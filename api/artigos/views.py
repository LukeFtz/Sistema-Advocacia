import copy
import json

from rest_framework.exceptions import NotFound
from rest_framework.pagination import PageNumberPagination

from api.pagination import PaginationClass
from .models import Categoria, Artigo, ArtigosList, ArtigosGeneralPage
from rest_framework import viewsets, pagination
from rest_framework.views import APIView
from rest_framework import permissions
from .serializers import CategoriaSerializer, ArtigoSerializer, ArtigoGeneralSerializer
from django.views.decorators.csrf import ensure_csrf_cookie, requires_csrf_token
from django.core.files.storage import FileSystemStorage
from django.http import JsonResponse
from rest_framework.response import Response
from django.core.paginator import Paginator

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all().order_by('nome')
    serializer_class = CategoriaSerializer
    # permission_classes = [permissions.IsAuthenticated]

class ArtigoViewSet(viewsets.ModelViewSet):
    queryset = Artigo.objects.all().order_by('id').reverse()
    serializer_class = ArtigoSerializer
    # permission_classes = [permissions.IsAuthenticated]

class ArtigoByCategoryViewSet(APIView):
    def get(self, request, category=None):
        model_category = Categoria.objects.filter(nome=category).first()
        try:
            requested_page=request.query_params['page']
            PAGE_SIZE = 16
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
                generalpage = ArtigosGeneralPage(category,_icon,articles_dict,_pagination)
                general_serializer = ArtigoGeneralSerializer(generalpage).data
                return Response(general_serializer)
        except Exception as e:
            print(e)
            return Response({'response':None})
        raise NotFound(detail="Error 404, data not found", code=404)


class ArtigoFrontViewSet(APIView):
    def get(self, request):
        categories = Categoria.objects.all().order_by('nome')
        responseData=[]
        for category in categories:
            front_data = {}
            toList = Artigo.objects.filter(categoria=category).values('id', 'titulo','imagem').order_by('id').reverse()[:3]
            getIcon = Categoria.objects.filter(nome=category.nome).values('icone').first()
            front_data['name'] = category.nome
            front_data['icon'] = '/media/' + getIcon['icone']
            for  index,artigo in enumerate(toList):
                toList[index]['imagem'] = '/media/' + artigo['imagem']
            front_data['data'] = toList
            responseData.append(front_data)
        return Response(responseData)
class upload_image_view(viewsets.ViewSet):
    def create(self, request):
        f= request.FILES['image']
        fs = FileSystemStorage()
        filename = str(f).split('.')[0]
        file = fs.save(filename,f)
        fileurl = fs.url(file)
        return JsonResponse({'success':1, 'file':{'url':fileurl}})

    def update(self, request):
        f= request.FILES['image']
        fs = FileSystemStorage()
        filename = str(f).split('.')[0]
        file = fs.save(filename,f)
        fileurl = fs.url(file)
        return JsonResponse({'success':1, 'file':{'url':fileurl}})
