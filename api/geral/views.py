from rest_framework.response import Response
from rest_framework.views import APIView

from artigos.models import Categoria
from atuacao.models import AreaAtuacao
from geral.models import NavbarItem
from geral.serializers import NarvbarSerializer

class NavbarViewSet(APIView):
    def get(self, request):
        data_list={"atuacao":[],"artigo":[]}
        atuacao_queryset = AreaAtuacao.objects.all().values('id', 'nome', 'icone').order_by('nome')
        artigo_queryset = Categoria.objects.all().values('id', 'nome', 'icone').order_by('nome')

        for atuacao in atuacao_queryset:
            nav_item=NavbarItem(atuacao['id'],atuacao['nome'],"/media/"+atuacao['icone'])
            data_list["atuacao"].append(nav_item.getDict)

        for artigo in artigo_queryset:
            nav_item=NavbarItem(artigo['id'],artigo['nome'],"/media/"+artigo['icone'])
            data_list["artigo"].append(nav_item.getDict)
        navbar_serializer = NarvbarSerializer(data_list).data
        return Response(navbar_serializer)