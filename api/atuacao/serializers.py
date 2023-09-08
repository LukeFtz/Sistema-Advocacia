from rest_framework.utils import json
from .models import AreaAtuacao, Diretrizes
from rest_framework import serializers

class AreaAtuacaoSerializer(serializers.ModelSerializer):
    conteudo = serializers.SerializerMethodField()

    def get_conteudo(self, obj):
        return json.loads(obj.conteudo)
    class Meta:
        model = AreaAtuacao
        fields = ['id', 'nome', 'descricao', 'imagem', 'icone', 'conteudo']


class AreaAtuacaoDiretrizSerializer(serializers.ModelSerializer):
    class Meta:
        model = AreaAtuacao
        fields = ['id', 'nome']


class DiretrizSerializer(serializers.ModelSerializer):
    atuacao = AreaAtuacaoDiretrizSerializer()
    conteudo = serializers.SerializerMethodField()
    def get_conteudo(self,obj):
        return json.loads(obj.conteudo)
    class Meta:
        model = Diretrizes
        fields = ['id', 'nome', 'atuacao', 'descricao', 'imagem', 'conteudo']
