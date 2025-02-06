from django.contrib.auth.models import User
from django.db.models import Avg, Q
from rest_framework.authentication import TokenAuthentication
from django.db import IntegrityError

from api.pagination import PaginationClass
from geral.constants import PAGE_PAGINATION_SIZE
from geral.pernissions import AdminPermission, PublishPermission
from .models import Categoria, Artigo, ArtigosList, ArtigosGeneralPage, ArtigoMainPage, ArtigosCategoryList, \
    ArticleRating, CategoriesListPage, HiddenArticlesList, HiddenArtigo, HiddenMainCategoria, HiddenSubCategoria, \
    ArtigoPublishListPage,HiddenSubcategoryPublishListPage,HiddenArtigoPublishListPage
from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .serializers import CategoriaSerializer, ArtigoSerializer, ArtigoGeneralSerializer, ArtigoMainSerializer, \
    ArtigoByCategorySerializer, ArticleRatingSerializer, ArtigoPublishSerializer, ArtigoPublishListSerializer, CategoriasGetSerializer, HiddenArtigoPublishListSerializer, HiddenArtigoPublishSerializer, HiddenArtigoWebSerializer, HiddenCategoriaSerializer, HiddenContentWebSerializer, HiddenSubCategoriaListSerializer, HiddenSubCategoriaSerializer

from rest_framework.response import Response
from django.core.paginator import Paginator

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all().order_by('nome')
    serializer_class = CategoriaSerializer
    authentication_classes = [TokenAuthentication]
    # permission_classes = [permissions.IsAuthenticated]
    pagination_class = None

    def list(self, request):
        category = Categoria.objects.all().values('id','nome','icone').order_by('nome')
        category_destaque = Categoria.objects.filter(nome="Destaques").values('id').first()
        for item in category:
            item['destaque_id']=category_destaque['id']
            
        hidden_category = HiddenMainCategoria.objects.all().values('id','nome').order_by('nome')
        queryset = CategoriesListPage(category,hidden_category)
        serializer_class = CategoriasGetSerializer(queryset).data
        return Response(serializer_class,status=status.HTTP_200_OK)

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]

class ArtigoViewSet(viewsets.ModelViewSet):
    queryset = Artigo.objects.all().order_by('titulo')
    serializer_class = ArtigoPublishSerializer
    authentication_classes = [TokenAuthentication]

    def list(self, request):
        try:
            requested_categoria = int(request.query_params['categoria'])
            categoria = Categoria.objects.get(id=requested_categoria)
            queryset = Artigo.objects.filter(categoria=categoria).order_by('titulo').values('id','titulo')
            article = ArtigoPublishListPage(fields=queryset, category_id=getattr(categoria,'id'),category_name=getattr(categoria,'nome'))
            serializer_class = ArtigoPublishListSerializer(article).data
            return Response(serializer_class,status=status.HTTP_200_OK)
        except Exception as e:
            return Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]


class HiddenCategoriaViewSet(viewsets.ModelViewSet):
    queryset = HiddenMainCategoria.objects.all().order_by('nome')
    serializer_class = HiddenCategoriaSerializer
    authentication_classes = [TokenAuthentication]
    pagination_class = None

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]


class HiddenSubCategoriaViewSet(viewsets.ModelViewSet):
    queryset = HiddenSubCategoria.objects.all().order_by('nome')
    serializer_class = HiddenSubCategoriaSerializer
    authentication_classes = [TokenAuthentication]
    pagination_class = None

    def list(self, request):
        try:
            requested_hidden_categoria = int(request.query_params['hidden_categoria'])
            hidden_categoria = HiddenMainCategoria.objects.get(id=requested_hidden_categoria)
            queryset = HiddenSubCategoria.objects.filter(main_categoria=hidden_categoria).order_by('nome').values('id','nome')
            hidden_subcategory = HiddenSubcategoryPublishListPage(fields=queryset, hidden_category_id=getattr(hidden_categoria,'id'), hidden_category_name=getattr(hidden_categoria,'nome'))
            serializer_class = HiddenSubCategoriaListSerializer(hidden_subcategory).data
            return Response(serializer_class,status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"Error":str(e)},status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    # requested_categoria = int(request.query_params['categoria'])
    #         categoria = Categoria.objects.get(id=requested_categoria)
    #         queryset = Artigo.objects.filter(categoria=categoria).order_by('titulo').values('id','titulo')
    #         article = ArtigoPublishListPage(fields=queryset, category_id=getattr(categoria,'id'),category_name=getattr(categoria,'nome'))
    #         serializer_class = ArtigoPublishListSerializer(article).data
    #         return Response(serializer_class,status=status.HTTP_200_OK)
    #     except Exception as e:
    #         return Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]


class HiddenArtigoViewSet(viewsets.ModelViewSet):
    queryset = HiddenArtigo.objects.all().order_by('titulo')
    serializer_class = HiddenArtigoPublishSerializer
    authentication_classes = [TokenAuthentication]
    pagination_class = None
    def list(self, request):
        try:
            requested_hidden_subcategoria = int(request.query_params['hidden_subcategoria'])
            hidden_subcategoria = HiddenSubCategoria.objects.get(id=requested_hidden_subcategoria)
            queryset = HiddenArtigo.objects.filter(categoria=hidden_subcategoria).order_by('titulo').values('id','titulo')
            hidden_article = HiddenArtigoPublishListPage(fields=queryset, hidden_category_id=getattr(hidden_subcategoria,'id'),
                                                        hidden_category_name=getattr(hidden_subcategoria,'nome'))
            serializer_class = HiddenArtigoPublishListSerializer(hidden_article).data
            return Response(serializer_class,status=status.HTTP_200_OK)
        except Exception as e:
            return Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]


class HiddenContentWebViewSet(APIView):
    def get(self, request, category=None):
        model_hidden_category = HiddenMainCategoria.objects.get(nome=category)
        model_hidden_subcategory = HiddenSubCategoria.objects.filter(main_categoria=model_hidden_category).order_by('nome')
        data_obj=HiddenArticlesList()
        data_obj.id=getattr(model_hidden_category,'id')
        data_obj.id=1
        data_obj.category=getattr(model_hidden_category,'nome')
        data_obj.symbol=getattr(model_hidden_category,'sigla')

        aux_data=[]

        for hidden_subcategoria in model_hidden_subcategory:
            aux_subcategory={
                "id":getattr(hidden_subcategoria,'id'),
                "name":getattr(hidden_subcategoria,'nome')
            }
            
            aux_article=HiddenArtigo.objects.filter(categoria=hidden_subcategoria).values("id",'titulo').order_by('titulo')
            aux_subcategory['items']=aux_article
            aux_data.append(aux_subcategory)
        data_obj.subcategory=aux_data

        data = HiddenContentWebSerializer(data_obj).data
        return Response(data,status=status.HTTP_200_OK)


class HiddenArticleContentWebView(APIView):
    def get(self, request, category=None,subcategory=None,article=None):
        model_hidden_category = HiddenMainCategoria.objects.get(nome=category)
        model_hidden_subcategory = HiddenSubCategoria.objects.filter(Q(main_categoria=model_hidden_category)&Q(nome=subcategory)).first()
        model_hidden_article = HiddenArtigo.objects.get(Q(titulo=article)&Q(categoria=model_hidden_subcategory))

        data = HiddenArtigoWebSerializer(model_hidden_article).data
        return Response(data,status=status.HTTP_200_OK)

class ArtigoByCategoryViewSet(APIView):
    def get(self, request, category=None):
        try:
            model_category = Categoria.objects.filter(nome=category).first()
            model_category_list = Categoria.objects.filter(~Q(nome="Gerais")&~Q(nome="Destaques")).order_by('?').values('nome', 'icone')[:8]
            requested_page=request.query_params['page']
            for item in model_category_list:
                item['icone']='/media/'+item['icone']
            PAGE_SIZE = PAGE_PAGINATION_SIZE
            if (model_category):
                list_items = Artigo.objects.filter(categoria=model_category).values('id', 'titulo', 'imagem').order_by('id').reverse()
                aux_data=[]
                for item in list_items:
                    item['imagem'] = '/media/'+item['imagem']
                    aux_data.append(ArtigosList(item['id'], item['titulo'], item['imagem']))
                query_set = aux_data
                paginator = Paginator(query_set, PAGE_SIZE)
                icon=Categoria.objects.filter(nome=category).values('icone').first()
                _icon='/media/'+icon['icone']
                page_data = paginator.page(requested_page)
                articles_serializer = ArtigoSerializer(page_data, many=True).data
                aux_pagination={}
                paginator_obj=paginator.page(requested_page)
                if paginator_obj.has_previous():
                    aux_pagination['prev']=paginator_obj.previous_page_number()
                else:
                    aux_pagination['prev'] = None
                if paginator_obj.has_next():
                    aux_pagination['next']=paginator_obj.next_page_number()
                else:
                    aux_pagination['next'] = None
                aux_pagination['current']=requested_page
                aux_pagination['range']=paginator.get_elided_page_range(number=int(requested_page),on_each_side=3)
                _pagination=(PaginationClass(aux_pagination['prev'],aux_pagination['next'],aux_pagination['current']
                                             ,aux_pagination['range']).getDict)
                articles_dict=[]
                for item in articles_serializer:
                    _item={'id':item['id'],'titulo':item['titulo'],'imagem':item['imagem']}
                    articles_dict.append(_item)
                generalpage = ArtigosGeneralPage(category,_icon,articles_dict,_pagination,model_category_list)
                general_serializer = ArtigoGeneralSerializer(generalpage).data
                return Response(general_serializer,status=status.HTTP_200_OK)
        except Exception as e:
            Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class ArtigoContentViewSet(APIView):
    def get(self, request,artigo=None):
        try:
            model_category = Categoria.objects.filter(~Q(nome="Gerais")&~Q(nome="Destaques")).order_by('?').values('nome','icone')[:8]
            model_article = Artigo.objects.filter(titulo=artigo).values('id','titulo','conteudo','descricao','autor',
                                                                        'imagem','created_at','updated_at').first()
            model_rating = ArticleRating.objects.filter(article=model_article['id']).aggregate(Avg("rating", default=0))
            rating_count = ArticleRating.objects.filter(article=model_article['id']).count()
            autor = User.objects.get(pk=model_article['autor'])
            for item in model_category:
                item['icone']='/media/'+item['icone']
            article=ArtigoMainPage(id=model_article['id'],titulo=model_article['titulo'],descricao=model_article['descricao'],
                                   imagem='/media/'+model_article['imagem'],conteudo=model_article['conteudo'],
                                   autor=autor.first_name+" "+autor.last_name,categorias=model_category,
                                   rating={'value':round(model_rating['rating__avg'], 1),'count':rating_count},
                                   created_at=model_article['created_at'],updated_at=model_article['updated_at']
                                   )
            article_serializer = ArtigoMainSerializer(article).data
            return Response(article_serializer,status=status.HTTP_200_OK)
        except Exception as e:
            print(e)
            return Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class ArtigoRatingViewSet(APIView):
    def post(self, request):
        data = request.data
        article = Artigo.objects.get(id=int(data['article']))
        rating = ArticleRating(ipaddress=data['ipaddress'], rating=data['rating'], article=article)

        serialized_data = ArticleRatingSerializer(data=rating)
        try:
            ArticleRating.objects.create(ipaddress=data['ipaddress'],rating=data['rating'],article=article)
            serialized_data.is_valid()
            serialized_data.validated_data
            serialized_data.save()
            return Response(serialized_data.data)
        except IntegrityError:
            update = ArticleRating.objects.get(ipaddress=data['ipaddress'], article=article)
            serialized_data = ArticleRatingSerializer(update, data=rating)
            serialized_data.is_valid()
            serialized_data.validated_data
            serialized_data.save()
            return Response(serialized_data.data,status=status.HTTP_200_OK)

class ArtigoFrontViewSet(APIView):
    def get(self, request):
        responseData=[]
        try:
            categories = Categoria.objects.all().order_by('nome')
            for category in categories:
                front_data = {}
                toList = Artigo.objects.filter(categoria=category).values('id', 'titulo','imagem').order_by('id').reverse()[:3]
                getIcon = Categoria.objects.filter(nome=category.nome).values('icone').first()
                # front_data['name'] = category.nome
                # front_data['icon'] = '/media/' + getIcon['icone']
                for index,artigo in enumerate(toList):
                    toList[index]['imagem'] = '/media/' + artigo['imagem']
                # front_data['data'] = toList
                categories_articles=ArtigosCategoryList(category.nome,'/media/' + getIcon['icone'],toList)
                # responseData.append(front_data)
                responseData.append(categories_articles)
            print(responseData)
            response = ArtigoByCategorySerializer(responseData,many=True).data
            return Response(response,status=status.HTTP_200_OK)
        except Exception:
            # raise Exception
            return Response(None,status=status.HTTP_500_INTERNAL_SERVER_ERROR)
