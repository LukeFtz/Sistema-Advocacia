from rest_framework.utils import json

from .models import Categoria, Artigo
from rest_framework import serializers
class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['id','nome','icone']


class ArtigoSerializer(serializers.ModelSerializer):
    categoria = CategoriaSerializer(many=True)
    class Meta:
        model = Artigo
        fields = ['id', 'titulo', 'categoria','imagem']
        # fields = ['id', 'url', 'titulo', 'descricao', 'imagem', 'descricao_imagem', 'fonte_imagem', 'autor', 'categoria']


