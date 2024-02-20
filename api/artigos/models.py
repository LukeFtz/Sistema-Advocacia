from django.db import models
from django.contrib.auth.models import User
from django_editorjs_fields import EditorJsJSONField

from atuacao.validators import validate_icon_extension


class Categoria(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    icone = models.FileField(upload_to='artigos/icons/', validators=[validate_icon_extension], null=True)# remover o null
    def __str__(self):
        return self.nome


class Artigo(models.Model):
      titulo = models.CharField(max_length=200,unique=True)
      descricao = models.CharField(max_length=300)
      imagem = models.ImageField(upload_to='artigos/')
      descricao_imagem = models.CharField(max_length=150, verbose_name="Descrição da Imagem")#Remove this atribute
      fonte_imagem = models.CharField(max_length=50, verbose_name="Fonte da Imagem")#Remove this atribute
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
                          "byFile": "/media/artigos/"
                      }
                  }
              },
          },
          blank=True, null=True  # Retirar o black e o null em producao
      )
      autor = models.ForeignKey(User, on_delete=models.SET("NP-Advocacia"))
      categoria = models.ManyToManyField(Categoria, related_name="categorias")
      def __str__(self):
          return self.titulo

class ArtigosList:
    def __init__(self,id,titulo,imagem):
        self.id=id
        self.titulo=titulo
        self.imagem=imagem
    @property
    def getId(self):
        return self.id
    @property
    def getTitulo(self):
        return self.titulo
    @property
    def getImagem(self):
        return self.imagem

class ArtigosGeneralPage:
    # def __init__(self,categoria,icone,artigos):
    def __init__(self,categoria,icone,artigos,paginacao,categoryList):
        self.categoria=categoria
        self.icone=icone
        self.artigos=artigos
        self.paginacao=paginacao
        self.categoryList=categoryList

class ArtigoMainPage:
    def __init__(self,titulo,descricao,imagem,descricao_imagem,fonte_imagem,conteudo,autor,categorias):
        self.titulo = titulo
        self.descricao = descricao
        self.imagem = imagem
        self.descricao_imagem = descricao_imagem
        self.fonte_imagem = fonte_imagem
        self.conteudo = conteudo
        self.autor = autor
        self.categorias = categorias

    @property
    def getDict(self):
        data={'descricao':self.descricao}
        return data
