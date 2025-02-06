from django.db.models import Q
from rest_framework.authentication import TokenAuthentication
from rest_framework.exceptions import NotFound

from geral.pernissions import AdminPermission, PublishPermission
from .models import AreaAtuacao, Diretrizes, AtuacaoSummary,DiretrizesList
from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .serializers import (AreaAtuacaoSerializer, DiretrizSerializer,
                          AreaAtuacaoGeralSerializer, AtuacaoSummarySerializer,
                          DiretrizListSerializer, AreaAtuacaoWebGeralSerializer)
from rest_framework.response import Response

class AreaAtuacaoViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaoSerializer
    authentication_classes = [TokenAuthentication]
    # permission_classes = [permissions.IsAuthenticated]
    pagination_class = None

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]

class AreaAtuacaoGeralViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaoGeralSerializer
    authentication_classes = [TokenAuthentication]
    # permission_classes = [permissions.IsAuthenticated]
    pagination_class = None

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]

class AreaAtuacaoGeralWebPageViewSet(viewsets.ModelViewSet):
    queryset = AreaAtuacao.objects.all().order_by('nome')
    serializer_class = AreaAtuacaoWebGeralSerializer
    pagination_class = None


class DiretrizViewSet(viewsets.ModelViewSet):
    queryset = Diretrizes.objects.all().order_by('nome')
    serializer_class = DiretrizSerializer
    authentication_classes = [TokenAuthentication]
    # permission_classes = [permissions.IsAuthenticated]
    pagination_class = None

    def list(self, request):
        try:
            requested_atuacao = int(request.query_params['atuacao'])
            atuacao = AreaAtuacao.objects.get(id=requested_atuacao)
            queryset = Diretrizes.objects.filter(atuacao=atuacao).order_by('nome').values('id','nome')
            diretriz = DiretrizesList(fields=queryset, diretriz_id=getattr(atuacao,'id'),diretriz_name=getattr(atuacao,'nome'))
            serializer_class = DiretrizListSerializer(diretriz).data
            return Response(serializer_class,status=status.HTTP_202_ACCEPTED)
        except Exception as e:
            return Response({"error":str(e)},status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def destroy(self, request, pk=None):
        obj_del = self.get_object()
        obj_del.delete()
        return Response({"id":int(pk)},status=status.HTTP_200_OK)

    def get_permissions(self):
        if self.action == 'destroy':
            permission_classes = [IsAuthenticated, AdminPermission]
        else:
            permission_classes = [IsAuthenticated, (AdminPermission | PublishPermission)]
        return [permission() for permission in permission_classes]


class AtuacaoPageViewSet(APIView):
    def get(self, request, atuacao=None):
        model_category = AreaAtuacao.objects.filter(nome=atuacao).first()
        areaAtuacaoList = AreaAtuacao.objects.filter(~Q(nome="Geral")).order_by('?').values('id','nome', 'icone')[:8]
        if (model_category):
            _atuacao = AreaAtuacao.objects.filter(nome=atuacao).values('id', 'nome',
                                                                                       'imagem','imagem_page',
                                                                                       'icone','conteudo').first()
            list_items = Diretrizes.objects.filter(atuacao=model_category).values('id', 'nome','descricao')
            _atuacao['conteudo'] = _atuacao['conteudo']
            _atuacao['imagem'] = '/media/'+_atuacao['imagem']
            _atuacao['imagem_page'] = '/media/'+_atuacao['imagem_page']
            _atuacao['icone'] = '/media/'+_atuacao['icone']

            for item in areaAtuacaoList:
                item['icone'] = '/media/'+item['icone']

            data = {}
            data['diretrizes'] = list_items
            data['atuacao'] = _atuacao
            data['list'] = areaAtuacaoList

            return Response(data)

        raise NotFound(detail="Error 404, data not found", code=404)

class DiretrizByAtuacaoViewSet(APIView):#Rever este endpoint
    def get(self, request, atuacao=None, diretriz=None):
        model_category = AreaAtuacao.objects.filter(nome=atuacao).first()
        diretriz = Diretrizes.objects.filter(nome=diretriz).first()
        areaAtuacaoList = AreaAtuacao.objects.filter(~Q(nome="Geral")).order_by('?').values('id','nome', 'icone')[:8]
        # areaAtuacaoList = AreaAtuacao.objects.order_by('?').values('id', 'nome','icone')[:8]
        if (diretriz and model_category):
            _diretriz = Diretrizes.objects.filter(nome=diretriz).values('id', 'nome',
                                                                        'imagem', 'descricao', 'conteudo').first()
            _diretriz['conteudo'] = _diretriz['conteudo']
            _diretriz['imagem'] = '/media/' + _diretriz['imagem']
            diretrizList = Diretrizes.objects.filter(atuacao=model_category).order_by('nome').values('id', 'nome')

            for item in areaAtuacaoList:
                item['icone'] = '/media/'+item['icone']

            data = {}
            data['diretrizesList'] = diretrizList
            data['diretriz'] = _diretriz
            data['list'] = areaAtuacaoList

            return Response(data)

        raise NotFound(detail="Error 404, data not found", code=404)

class AtuacaoSummaryViewSet(APIView):
    def get(self, request):
        try:
            atuacao = AreaAtuacao.objects.filter(~Q(nome="Geral")).order_by('?').values('id','nome', 'icone')[:8]
            # atuacao = AreaAtuacao.objects.order_by('?').values('id','nome','icone')[:8]

            for item in atuacao:
                item['icone'] ='/media/' + item['icone']

            count = AreaAtuacao.objects.all().count()-8

            # atuacao_summary = {}
            # atuacao_summary['count'] = count
            # atuacao_summary['atuacao'] = atuacao

            atuacao_model = AtuacaoSummary(count,atuacao)
            response = AtuacaoSummarySerializer(atuacao_model).data

            return Response(response)
        except Exception:
            return  Response(None)
        # return Response(front_data)