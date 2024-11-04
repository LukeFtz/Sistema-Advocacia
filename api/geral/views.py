import os

from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import viewsets, status, permissions
from rest_framework.authentication import TokenAuthentication
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView

from api.pagination import PaginationClass, ViewsetsPagination
from artigos.models import Categoria, Artigo, ArtigosSitemap, HiddenArtigo, HiddenArtigosSitemap, HiddenMainCategoria, HiddenSubCategoria
from atuacao.models import AreaAtuacao, Diretrizes, AtuacaoSitemap
from geral.models import NavbarItem, ImageManager
from geral.serializers import NarvbarSerializer, SitemapSerializer, ImageManagerSerializer
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.authtoken.models import Token
from rest_framework.response import Response

class AuthTokenPublish(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        try:
            serializer = self.serializer_class(data=request.data,
                                               context={'request': request})
            serializer.is_valid(raise_exception=True)
            user = serializer.validated_data['user']
            token, created = Token.objects.get_or_create(user=user)
            groups=user.groups.all().values("name")
            roles=[]
            for role in groups:
                roles.append(role["name"])
            return Response({
                'access_token': token.key,
                'user_id': user.pk,
                'name': user.first_name,
                'role':roles
            }, status=status.HTTP_200_OK)
        except:
            return Response({'not_found':True}, status=status.HTTP_404_NOT_FOUND)

class ImageManagerViewSet(viewsets.ModelViewSet):
    serializer_class = ImageManagerSerializer
    queryset = ImageManager.objects.all().order_by('id').reverse()
    authentication_classes = [TokenAuthentication]
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = ViewsetsPagination

    def destroy(self, request, pk=None):
        picture = ImageManager.objects.get(id=pk)

        try:
            if picture.image:
                os.remove(picture.image.path)
            picture.delete()
            return Response({"deleted":True}, status=status.HTTP_200_OK)
        except:
            return Response({"error":True}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class NavbarViewSet(APIView):
    def get(self, request):
        data_list={"atuacao":[],"artigo":[]}
        atuacao_queryset = AreaAtuacao.objects.filter(~Q(nome="Geral")).values('id', 'nome', 'icone').order_by('nome')
        artigo_queryset = Categoria.objects.filter(~Q(nome="Gerais")&~Q(nome="Destaques")).values('id', 'nome', 'icone').order_by('id').reverse()

        for atuacao in atuacao_queryset:
            nav_item=NavbarItem(atuacao['id'],atuacao['nome'],"/media/"+atuacao['icone'])
            data_list["atuacao"].append(nav_item.getDict)

        for artigo in artigo_queryset:
            nav_item=NavbarItem(artigo['id'],artigo['nome'],"/media/"+artigo['icone'])
            data_list["artigo"].append(nav_item.getDict)

        navbar_serializer = NarvbarSerializer(data_list).data
        return Response(navbar_serializer)

class MainPageFrontViewSet(APIView):
    def get(self, request):
        try:
            atuacao = AreaAtuacao.objects.filter(~Q(nome="Geral")).order_by('?').values('id','nome','icone')[:8]

            for item in atuacao:
                item['icone'] ='/media/' + item['icone']

            count = AreaAtuacao.objects.all().count()-8
            front_data = {}

            front_data['count'] = count
            front_data['atuacao'] = atuacao

            destaque = Categoria.objects.get(nome="Destaques")
            data = Artigo.objects.filter(categoria=destaque).values('id','titulo','imagem','categoria').order_by('id').reverse()[:3]

            for item in data:
                article_category=Categoria.objects.filter(id=item['categoria']).values('nome').first()
                item['imagem'] ='/media/' + item['imagem']
                item['categoria'] = article_category['nome']

            response={}
            response['atuacao']=front_data
            response['artigos']=data

            return Response(response, status=status.HTTP_200_OK)
        except Exception:
            return Response(None, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        # return Response(front_data)

class SitemapViewSet(APIView):
    def get(self, request):
        try:
            category_queryset = Categoria.objects.all()
            atuacao_queryset = AreaAtuacao.objects.all()
            hidden_main_artigo_queryset = HiddenMainCategoria.objects.all().order_by('nome')
            # hidden_subcategory_artigo_queryset = HiddenSubCategoria.objects.all().order_by('nome')
            # hidden_artigo_queryset = HiddenArtigo.objects.all().order_by('nome')

            serializer_data = {"artigo":[],"atuacao":[],'artigo_cat':[],'atuacoes_cat':[],"hidden_artigo":[]}

            for category in category_queryset:
                article_queryset = Artigo.objects.filter(categoria=category).order_by('id').reverse()
                serializer_data["artigo_cat"].append(category.nome)
                for article in article_queryset:
                    serializer_data["artigo"].append(ArtigosSitemap(categoria=category.nome,artigo=article.titulo).getDict)

            for atuacao in atuacao_queryset:
                diretriz_queryset = Diretrizes.objects.filter(atuacao=atuacao)
                serializer_data["atuacoes_cat"].append(atuacao.nome)
                for diretriz in diretriz_queryset:
                    serializer_data["atuacao"].append(AtuacaoSitemap(categoria=atuacao.nome,atuacao=diretriz.nome).getDict)

            for hidden_main_category in hidden_main_artigo_queryset:
                hidden_subcategory_artigo_queryset = HiddenSubCategoria.objects.filter(main_categoria=hidden_main_category)
                for hidden_subcategory in hidden_subcategory_artigo_queryset:
                    hidden_artigo_queryset = HiddenArtigo.objects.filter(categoria=hidden_subcategory).order_by('id').reverse()
                    for hidden_article in hidden_artigo_queryset:
                        serializer_data["hidden_artigo"].append(HiddenArtigosSitemap(
                            main_category=hidden_main_category.nome,
                            subcategory=hidden_subcategory.nome,
                            article=hidden_article.titulo
                        ).getDict)

            sitemap_serializer = SitemapSerializer(serializer_data).data

            return Response(sitemap_serializer,status=status.HTTP_200_OK)
        except Exception as e:
            print(e)
            return Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)