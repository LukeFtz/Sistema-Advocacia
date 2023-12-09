import copy
import json

from rest_framework.exceptions import NotFound
from rest_framework.pagination import PageNumberPagination

from .models import Categoria, Artigo
from rest_framework import viewsets, pagination
from rest_framework.views import APIView
from rest_framework import permissions
from .serializers import CategoriaSerializer, ArtigoSerializer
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
class Test:
    def __init__(self,id,titulo,imagem,categoria):
        self.id=id
        self.titulo=titulo
        self.imagem=imagem
        self.categoria=categoria
class YourPagination(pagination.PageNumberPagination):

    def get_paginated_response(self, data):
        return Response({
            'links': {
               'next': self.get_next_link(),
               'previous': self.get_previous_link()
            },
            'count': self.page.paginator.count,
            'total_pages': self.page.paginator.num_pages,
            'results': data
        })

class ArtigoByCategoryViewSet(APIView):
    def get(self, request, category=None):
        model_category = Categoria.objects.filter(nome=category).first()
        # pagination_class = defaultPaginationClass
        PAGE_SIZE = 10
        if (model_category):
            data={}
            list_items = Artigo.objects.filter(categoria=model_category).values('id', 'titulo', 'imagem').order_by('id').reverse()
            # serializer = ArtigoSerializer(list_items, many=True, context={'request': request})
            # return Response(serializer.data)
            aux=[]
            # aux=list_items
            # aux['categoria']=category
            for item in list_items:
                item['imagem'] = '/media/'+item['imagem']
                aux.append(Test(item['id'], item['titulo'], item['imagem'], category))
            query_set = aux
            paginator = Paginator(query_set, 2)
            icon=Categoria.objects.filter(nome=category).values('icone').first()
            data['data']=list_items
            data['category']=category
            data['icon']='/media/'+icon['icone']
            words_in_book = paginator.page(1)
            serializer = ArtigoSerializer(words_in_book, many=True)
            aux_test={}
            aux_test['data']=serializer.data
            aux_test['count']=paginator.count
            # return paginator.get_paginated_response(serializer.data)
            return Response(aux_test)
            # return Response(serializer.data)
            # return Response(data)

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
