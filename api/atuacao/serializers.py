from django.db.models import Q
from rest_framework.utils import json
from .models import AreaAtuacao, Diretrizes
from rest_framework import serializers

class AreaAtuacaoSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = AreaAtuacao
        fields = ['id', 'nome', 'imagem', 'imagem_page','icone', 'conteudo','url']

class AreaAtuacaoGeralSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = AreaAtuacao
        fields = ['id', 'nome','url']

class AreaAtuacaoWebGeralSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = AreaAtuacao
        fields = ['id', 'nome','imagem']

class AreaAtuacaoDiretrizSerializer(serializers.ModelSerializer):
    class Meta:
        model = AreaAtuacao
        fields = ['id', 'nome']

class DiretrizSerializer(serializers.ModelSerializer):
    atuacao_list = serializers.SerializerMethodField()

    def get_atuacao_list(self, obj):
        category = AreaAtuacao.objects.filter(~Q(nome="Geral")).values('id', 'nome')
        try:
            return category
        except:
            return None
    # atuacao = AreaAtuacaoDiretrizSerializer()
    # conteudo = serializers.SerializerMethodField()
    # def get_conteudo(self,obj):
    #     return json.loads(obj.conteudo)

    class Meta:
        model = Diretrizes
        fields = ['id', 'nome','url', 'atuacao', 'descricao', 'imagem', 'conteudo','atuacao_list']

class DiretrizListSerializer(serializers.Serializer):
    diretriz_id = serializers.IntegerField()
    diretriz_name = serializers.CharField(max_length=80)
    fields = serializers.JSONField()

class AtuacaoSummarySerializer(serializers.Serializer):
    count = serializers.IntegerField()
    atuacao = serializers.JSONField()
