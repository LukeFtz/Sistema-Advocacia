from rest_framework.utils import json

from .models import Categoria, Artigo
from rest_framework import serializers
class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['id','nome','icone']


# class ArtigoSerializer(serializers.ModelSerializer):
#     categoria = CategoriaSerializer(many=True)
#     class Meta:
#         model = Artigo
#         fields = ['id', 'titulo', 'categoria','imagem']

class ArtigoSerializer(serializers.ModelSerializer):
# class ArtigoSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    titulo = serializers.CharField(max_length=200)
    categoria = serializers.CharField(max_length=80)
    imagem = serializers.CharField(max_length=500)

    class Meta:
        model = Artigo
        fields = ['id', 'titulo','categoria','imagem']

