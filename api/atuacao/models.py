from django.db import models
from django_editorjs import EditorJsField
from .validators import validate_icon_extension

class AreaAtuacao(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    home = models.BooleanField()
    posicao = models.IntegerField(unique=True, verbose_name='Posição', blank=True, null=True)
    imagem = models.ImageField(upload_to='atuacao/')
    imagem_page = models.ImageField(upload_to='atuacao/',
                                    verbose_name='Segunda Imagem da Pagina',
                                    blank=True, null=True)#Retirar o black e o null em producao
    icone = models.FileField(upload_to='atuacao/icons/', validators=[validate_icon_extension])
    conteudo = EditorJsField(editorjs_config={
        "tools": {
            "Image": {
                "config": {
                    "endpoints": {
                        "byFile": "media/artigos_media/",
                        "byUrl": "media/artigos_media/"
                    },
                    "additionalRequestHeaders": [{"Content-Type": "multipart/form-data"}]
                }
            },
            "Header": {
                "config": {
                    'placeholder': 'Enter a header',
                    'levels': [1, 2, 3, 4],

                }
            }
        }
    })

    def __str__(self):
        return self.nome


class Diretrizes(models.Model):
    nome = models.CharField(max_length=100, unique=True, name='nome')
    atuacao = models.ForeignKey(AreaAtuacao, on_delete=models.PROTECT, related_name='atuacao')
    descricao = models.CharField(max_length=300)
    imagem = models.ImageField(upload_to='atuacao/diretrizes/')
    conteudo = EditorJsField(editorjs_config={
        "tools": {
            "Image": {
                "config": {
                    "endpoints": {
                        "byFile": "media/artigos_media/",
                        "byUrl": "media/artigos_media/"
                    },
                    "additionalRequestHeaders": [{"Content-Type": "multipart/form-data"}]
                }
            }
        }
    })

    def __str__(self):
        return self.nome