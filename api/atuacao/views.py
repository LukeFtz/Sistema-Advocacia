import copy
import json
import os

from rest_framework.exceptions import NotFound

from artigos.models import Artigo
from .models import AreaAtuacao, Diretrizes
from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework import permissions
from .serializers import (AreaAtuacaoSerializer, DiretrizSerializer,
                          AreaAtuacaoGeralSerializer, AreaAtuacaonNavbarSerializer)
from django.http import JsonResponse
from rest_framework.response import Response

class AreaAtuacaoViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaoSerializer
    pagination_class = None
    # permission_classes = [permissions.IsAuthenticated]

class AreaAtuacaoGeralViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaoGeralSerializer
    pagination_class = None
    # permission_classes = [permissions.IsAuthenticated]
class AreaAtuacaoNavbarViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaonNavbarSerializer
    pagination_class = None
    # permission_classes = [permissions.IsAuthenticated]

class DiretrizViewSet(viewsets.ModelViewSet):
    queryset = Diretrizes.objects.all().order_by('id').reverse()
    serializer_class = DiretrizSerializer
    pagination_class = None
    # permission_classes = [permissions.IsAuthenticated]

class AtuacaoPageViewSet(APIView):
    def get(self, request, atuacao=None):
        model_category = AreaAtuacao.objects.filter(nome=atuacao).first()
        areaAtuacaoList = AreaAtuacao.objects.filter(home=True).order_by('posicao').values('id','nome', 'posicao','icone')
        if (model_category):
            _atuacao = AreaAtuacao.objects.filter(nome=atuacao).values('id', 'nome',
                                                                                       'imagem','imagem_page',
                                                                                       'icone','conteudo').first()
            list_items = Diretrizes.objects.filter(atuacao=model_category).values('id', 'nome','descricao')
            _atuacao['conteudo'] = json.loads(_atuacao['conteudo'])
            _atuacao['imagem'] = 'media/'+_atuacao['imagem']
            _atuacao['imagem_page'] = 'media/'+_atuacao['imagem_page']
            _atuacao['icone'] = 'media/'+_atuacao['icone']

            for item in areaAtuacaoList:
                item['icone'] = 'media/'+item['icone']

            data = {}
            data['diretrizes'] = list_items
            data['atuacao'] = _atuacao
            data['list'] = areaAtuacaoList

            # serializer = ArtigoSerializer(list_items, many=True, context={'request': request})
            return Response(data)

        raise NotFound(detail="Error 404, data not found", code=404)

class DiretrizByAtuacaoViewSet(APIView):#Rever este endpoint
    def get(self, request, atuacao=None):
        model_category = AreaAtuacao.objects.filter(nome=atuacao).first()
        if (model_category):
            _atuacao = AreaAtuacao.objects.filter(nome=atuacao).values().first()
            list_items = Diretrizes.objects.filter(atuacao=model_category).values()
            host = os.environ.get('LOCAL_HOST')
            for item in list_items:
                item['imagem'] = host+'media/'+item['imagem']#Retirar a tag host retirar em Producao
                item['conteudo'] = json.loads(item['conteudo'])

            data = {}
            data[_atuacao['nome']] = list_items

            # serializer = ArtigoSerializer(list_items, many=True, context={'request': request})
            return Response(data)

        raise NotFound(detail="Error 404, data not found", code=404)

class AtuacaoFrontViewSet(APIView):
    def get(self, request):
        atuacao = AreaAtuacao.objects.filter(home=True).values('id','nome','icone').order_by('posicao')[:8]
        # host = os.environ.get('LOCAL_HOST')

        for item in atuacao:
            item['icone'] ='media/' + item['icone']
            # item['conteudo'] = json.loads(item['conteudo'])

        count = AreaAtuacao.objects.all().count()-8
        front_data = {}

        front_data['count'] = count
        front_data['atuacao'] = atuacao

        data = Artigo.objects.all().values('id','titulo','imagem').order_by('id').reverse()[:3]

        for item in data:
            item['imagem'] ='media/' + item['imagem']

        response={}
        response['atuacao']=front_data
        response['artigos']=data



        return Response(response)
        # return Response(front_data)
