from rest_framework.response import Response
from rest_framework.views import APIView

from artigos.models import Categoria, Artigo
from atuacao.models import AreaAtuacao
from geral.models import NavbarItem
from geral.serializers import NarvbarSerializer

class NavbarViewSet(APIView):
    def get(self, request):
        data_list={"atuacao":[],"artigo":[]}
        atuacao_queryset = AreaAtuacao.objects.all().values('id', 'nome', 'icone').order_by('nome')
        artigo_queryset = Categoria.objects.all().values('id', 'nome', 'icone').order_by('nome')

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
            atuacao = AreaAtuacao.objects.filter(home=True).values('id','nome','icone').order_by('posicao')[:8]

            # for item in atuacao:
            #     item['icone'] ='/media/' + item['icone']
            #
            # count = AreaAtuacao.objects.all().count()-8
            # front_data = {}
            #
            # front_data['count'] = count
            # front_data['atuacao'] = atuacao
            #
            # data = Artigo.objects.all().values('id','titulo','imagem',).order_by('id').reverse()[:3]
            #
            # for item in data:
            #     article_category=Categoria.objects.filter(id=item['id']).values('nome').first() # Take out this line
            #     item['imagem'] ='/media/' + item['imagem']
            #     item['categoria'] = article_category['nome']

            response={}
            # response['atuacao']=front_data
            # response['artigos']=data

            return Response(response)
        except Exception:
            return  Response(None)
        # return Response(front_data)