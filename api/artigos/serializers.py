from rest_framework.fields import CharField
from rest_framework.utils import json

from .models import Categoria, Artigo
from rest_framework import serializers
class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['id','nome']


class ArtigoSerializer(serializers.ModelSerializer):
    categoria = CategoriaSerializer(many=True)
    conteudo = serializers.SerializerMethodField()
    def get_conteudo(self,obj):
        return json.loads(obj.conteudo)

    # def create_conteudo(self):

    class Meta:
        model = Artigo
        fields = ['id', 'url', 'titulo', 'descricao', 'imagem', 'descricao_imagem', 'fonte_imagem', 'conteudo', 'autor', 'categoria']


