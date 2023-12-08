import copy
import json

from rest_framework.exceptions import NotFound

from .models import Categoria, Artigo
from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework import permissions
from .serializers import CategoriaSerializer, ArtigoSerializer
from django.views.decorators.csrf import ensure_csrf_cookie, requires_csrf_token
from django.core.files.storage import FileSystemStorage
from django.http import JsonResponse
from rest_framework.response import Response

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
        if (model_category):
            data={}
            list_items = Artigo.objects.filter(categoria=model_category).values('id', 'titulo', 'imagem').order_by('id').reverse()
            # serializer = ArtigoSerializer(list_items, many=True, context={'request': request})
            # return Response(serializer.data)
            for item in list_items:
                item['imagem'] = '/media/'+item['imagem']
            icon=Categoria.objects.filter(nome=category).values('icone').first()
            data['data']=list_items
            data['category']=category
            data['icon']='/media/'+icon['icone']
            return Response(data)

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
