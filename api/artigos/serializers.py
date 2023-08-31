from .models import Categoria, Artigo
from rest_framework import serializers
class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['nome']


class ArtigoSerializer(serializers.ModelSerializer):

    categoria = CategoriaSerializer(many=True)
    # modify object here
    class Meta:
        model = Artigo
        fields = ['url', 'titulo', 'descricao', 'imagem', 'descricao_imagem', 'fonte_imagem', 'conteudo', 'autor', 'categoria']
