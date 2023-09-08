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
            list_items = Artigo.objects.filter(categoria=model_category).order_by('id').reverse()
            serializer = ArtigoSerializer(list_items, many=True, context={'request': request})
            return Response(serializer.data)

        raise NotFound(detail="Error 404, data not found", code=404)

class ArtigoFrontViewSet(APIView):
    def get(self, request):
        categories = list(Categoria.objects.all().order_by('nome'))
        front_data = {}
        for category in categories:
            data = category.__dict__
            untreated=Artigo.objects.filter(categoria=category).values().order_by('id').reverse()[:3]
            new_data = []
            for item in untreated:
                newcontent = copy.deepcopy(item)
                newcontent['conteudo'] = json.loads(item['conteudo'])
                new_data.append(newcontent)
            front_data[data['nome']] = new_data

        return Response(front_data)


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
