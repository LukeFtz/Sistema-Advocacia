from rest_framework.fields import DictField, IntegerField
from rest_framework.utils import json

from .models import Categoria, Artigo, ArtigosGeneralPage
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
    id = serializers.IntegerField()
    titulo = serializers.CharField(max_length=200)
    imagem = serializers.CharField(max_length=500)
    class Meta:
        model = Artigo
        fields = ['id', 'titulo','imagem']

class PaginationField(DictField):
    prev = IntegerField()
    next = IntegerField()
    current = IntegerField()

class ArtigoGeneralSerializer(serializers.Serializer):
    categoria = serializers.CharField(max_length=80)
    icone = serializers.CharField(max_length=200)
    artigos = serializers.JSONField()
    paginacao = serializers.JSONField()
    categoryList = serializers.JSONField()


class ArtigoMainSerializer(serializers.Serializer):
    titulo = serializers.CharField(max_length=200)
    descricao = serializers.CharField(max_length=300)
    imagem = serializers.CharField(max_length=300)
    conteudo = serializers.JSONField()
    autor = serializers.CharField(max_length=100)
    categorias = serializers.JSONField()
    rating = serializers.JSONField()

class ArtigoByCategorySerializer(serializers.Serializer):
    name = serializers.CharField(max_length=80)
    icon = serializers.CharField(max_length=200)
    data = serializers.JSONField()

