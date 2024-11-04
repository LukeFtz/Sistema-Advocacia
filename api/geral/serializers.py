from rest_framework import serializers

from geral.models import ImageManager

class ImageManagerSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImageManager
        fields = ['id', 'image', 'alt', 'title']

class NarvbarSerializer(serializers.Serializer):
    artigo = serializers.JSONField()
    atuacao = serializers.JSONField()

class SitemapSerializer(serializers.Serializer):
    artigo = serializers.ListField(
        child=serializers.JSONField()
    )
    atuacao = serializers.ListField(
        child=serializers.JSONField()
    )
    artigo_cat = serializers.ListField(
        child=serializers.CharField()
    )
    atuacoes_cat = serializers.ListField(
        child=serializers.CharField()
    )
    hidden_artigo = serializers.ListField(
        child=serializers.JSONField()
    )
