from django.db import models
from .validators import validate_icon_extension

class AreaAtuacao(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    imagem = models.ImageField(upload_to='atuacao/')
    imagem_page = models.ImageField(upload_to='atuacao/',
                                    verbose_name='Segunda Imagem da Pagina')
    icone = models.FileField(upload_to='atuacao/icons/', validators=[validate_icon_extension])
    conteudo = models.JSONField()

    def __str__(self):
        return self.nome

class Diretrizes(models.Model):
    nome = models.CharField(max_length=100, unique=True, name='nome')
    atuacao = models.ForeignKey(AreaAtuacao, on_delete=models.SET_DEFAULT,default=1)
    descricao = models.CharField(max_length=300)
    imagem = models.ImageField(upload_to='atuacao/diretrizes/')
    conteudo = models.JSONField()

    def __str__(self):
        return self.nome

class DiretrizesList:
    def __init__(self,diretriz_id,diretriz_name,fields):
        self.diretriz_id= diretriz_id
        self.diretriz_name= diretriz_name
        self.fields = fields

class AtuacaoSummary:
    def __init__(self,count,atuacao):
        self.count = count
        self.atuacao = atuacao

class AtuacaoSitemap:
    def __init__(self,categoria,atuacao):
        self.categoria=categoria
        self.atuacao=atuacao
    @property
    def getDict(self):
        data = {'categoria': self.categoria,'atuacao':self.atuacao}
        return data