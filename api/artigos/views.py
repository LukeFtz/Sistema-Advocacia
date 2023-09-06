from .models import Categoria, Artigo
from rest_framework import viewsets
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
    def list(self, request):
        queryset = Artigo.objects.all().order_by('id').reverse()
        serializer = ArtigoSerializer(queryset, many=True)
        return Response(serializer.data)

    def retrieve(self, request):
        queryset = Artigo.objects.filter(categoria = request.query_params('category')).order_by('id').reverse()
        serializer = ArtigoSerializer(queryset, many=True)
        return Response(serializer.data)

    # serializer_class = ArtigoSerializer
    # permission_classes = [permissions.IsAuthenticated]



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
