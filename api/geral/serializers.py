from rest_framework import serializers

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
