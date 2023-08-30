from .models import Categoria, Artigo
from rest_framework import viewsets
from rest_framework import permissions
from .serializers import CategoriaSerializer, ArtigoSerializer

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all().order_by('nome')
    serializer_class = CategoriaSerializer
    # permission_classes = [permissions.IsAuthenticated]

class ArtigoViewSet(viewsets.ModelViewSet):
    queryset = Artigo.objects.all()
    serializer_class = ArtigoSerializer
    # permission_classes = [permissions.IsAuthenticated]