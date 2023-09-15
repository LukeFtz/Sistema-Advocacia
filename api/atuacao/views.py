import copy
import json
import os

from rest_framework.exceptions import NotFound

from .models import AreaAtuacao, Diretrizes
from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework import permissions
from .serializers import AreaAtuacaoSerializer, DiretrizSerializer
from django.http import JsonResponse
from rest_framework.response import Response

class AreaAtuacaoViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaoSerializer
    pagination_class = None
    # permission_classes = [permissions.IsAuthenticated]

class DiretrizViewSet(viewsets.ModelViewSet):
    queryset = Diretrizes.objects.all().order_by('id').reverse()
    serializer_class = DiretrizSerializer
    pagination_class = None
    # permission_classes = [permissions.IsAuthenticated]

class DiretrizByAtuacaoViewSet(APIView):
    def get(self, request, atuacao=None):
        model_category = AreaAtuacao.objects.filter(nome=atuacao).first()
        if (model_category):
            _atuacao = AreaAtuacao.objects.filter(nome=atuacao).values().first()
            list_items = Diretrizes.objects.filter(atuacao=model_category).values()
            host = os.environ.get('LOCAL_HOST')
            for item in list_items:
                item['imagem'] = host+'media/'+item['imagem']
                item['conteudo'] = json.loads(item['conteudo'])

            data = {}
            data[_atuacao['nome']] = list_items

            # serializer = ArtigoSerializer(list_items, many=True, context={'request': request})
            return Response(data)

        raise NotFound(detail="Error 404, data not found", code=404)

class AtuacaoFrontViewSet(APIView):
    def get(self, request):
        atuacao = AreaAtuacao.objects.filter(home=True).values().order_by('posicao')[:8]
        host = os.environ.get('LOCAL_HOST')

        for item in atuacao:
            item['imagem'] = host + 'media/' + item['imagem']
            item['conteudo'] = json.loads(item['conteudo'])

        count = AreaAtuacao.objects.all().count()-8
        front_data = {}

        front_data['count'] = count
        front_data['atuacao'] = atuacao

        return Response(front_data)
