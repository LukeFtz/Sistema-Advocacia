from .models import Categoria, Artigo
from rest_framework import viewsets
from rest_framework import permissions
from .serializers import CategoriaSerializer, ArtigoSerializer
from django.views.decorators.csrf import ensure_csrf_cookie, requires_csrf_token
from django.core.files.storage import FileSystemStorage
from django.http import JsonResponse

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all().order_by('nome')
    serializer_class = CategoriaSerializer
    # permission_classes = [permissions.IsAuthenticated]

class ArtigoViewSet(viewsets.ModelViewSet):
    queryset = Artigo.objects.all()
    serializer_class = ArtigoSerializer
    # permission_classes = [permissions.IsAuthenticated]

@requires_csrf_token
def upload_image_view(request):
    f= request.FILES['image']
    fs = FileSystemStorage()
    filename = str(f).split('.')[0]
    file = fs.save(filename,f)
    fileurl = fs.url(file)
    return JsonResponse({'success':1, 'file':{'url':fileurl}})

