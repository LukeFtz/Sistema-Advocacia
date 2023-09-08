from django.db import models
from django.contrib.auth.models import User
from django_editorjs import EditorJsField
from rest_framework.utils import json


class Categoria(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    def __str__(self):
        return self.nome


class Artigo(models.Model):
      titulo = models.CharField(max_length=200)
      descricao = models.CharField(max_length=300)
      imagem = models.ImageField(upload_to='uploads/')
      descricao_imagem = models.CharField(max_length=150, verbose_name="Descrição da Imagem")
      fonte_imagem = models.CharField(max_length=50, verbose_name="Fonte da Imagem")
      conteudo = EditorJsField( editorjs_config={
          "tools":{
              "Image":{
                  "config": {
                      "endpoints":{
                          "byFile": "media/artigos_media/",
                          "byUrl": "media/artigos_media/"
                      },
                      "additionalRequestHeaders": [{"Content-Type":"multipart/form-data"}]
                  }
              }
          }
      })
      autor = models.ForeignKey(User, on_delete=models.SET("NP-Advocacia"))
      categoria = models.ManyToManyField(Categoria, related_name="categorias")
      def __str__(self):
          return self.titulo
      def get_conteudo(self):
          cleaned_data = self.clean()
          return  json.loads(cleaned_data.get('conteudo'))