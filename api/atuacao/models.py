from django.db import models
from django_editorjs_fields import EditorJsJSONField
from .validators import validate_icon_extension

class AreaAtuacao(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    home = models.BooleanField()
    posicao = models.IntegerField(unique=True, verbose_name='Posição', blank=True, null=True)
    imagem = models.ImageField(upload_to='atuacao/')
    imagem_page = models.ImageField(upload_to='atuacao/',
                                    verbose_name='Segunda Imagem da Pagina')
    icone = models.FileField(upload_to='atuacao/icons/', validators=[validate_icon_extension])
    conteudo = EditorJsJSONField(
        plugins=[
            "@editorjs/image",
            "@editorjs/header",
            "@editorjs/link",
            "@editorjs/list@latest",
            "@editorjs/checklist",
        ],
        tools={
            "Gist": {
                "class": "Gist"  # Include the plugin class. See docs Editor.js plugins
            },
            "LinkTool": {
                "class": "LinkTool",
            },
            "Image": {
                'class': 'ImageTool',
                "config": {
                    "endpoints": {
                        # Your custom backend file uploader endpoint
                        "byFile": "/media/atuacao/"
                    }
                }
            },
        }
    )

    def __str__(self):
        return self.nome

class Diretrizes(models.Model):
    nome = models.CharField(max_length=100, unique=True, name='nome')
    atuacao = models.ForeignKey(AreaAtuacao, on_delete=models.PROTECT, related_name='atuacao')
    descricao = models.CharField(max_length=300)
    imagem = models.ImageField(upload_to='atuacao/diretrizes/')
    conteudo = EditorJsJSONField(
        plugins=[
            "@editorjs/image",
            "@editorjs/header",
            "@editorjs/link",
            "@editorjs/list@latest",
            "@editorjs/checklist",
        ],
        tools={
            "Gist": {
                "class": "Gist"  # Include the plugin class. See docs Editor.js plugins
            },
            "LinkTool": {
                "class": "LinkTool",
            },
            "Image": {
                'class': 'ImageTool',
                "config": {
                    "endpoints": {
                        # Your custom backend file uploader endpoint
                        "byFile": "/media/atuacao/"
                    }
                }
            },
        }
    )

    def __str__(self):
        return self.nome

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