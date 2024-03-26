from rest_framework import serializers

class NarvbarSerializer(serializers.Serializer):
    artigo = serializers.JSONField()
    atuacao = serializers.JSONField()
