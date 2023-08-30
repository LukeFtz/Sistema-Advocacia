from django.db import models
from django_editorjs import EditorJsField
from django.contrib.auth.models import User
from django_editorjs import EditorJsField

class Categoria(models.Model):
    nome = models.CharField(max_length=80)

    def __str__(self):
        return self.nome

class Artigo(models.Model):
      titulo = models.CharField(max_length=200)
      descricao = models.CharField(max_length=300)
      imagem = models.ImageField()
      descricao_imagem = models.CharField(max_length=150, verbose_name="Descrição da Imagem")
      fonte_imagem = models.CharField(max_length=50, verbose_name="Fonte da Imagem")
      conteudo = EditorJsField()
      autor = models.ForeignKey(User, on_delete=models.SET("NP-Advocacia"))
      # categoria = models.ManyToManyField(Categoria, related_name="categorias")
      categoria = models.ManyToManyField(Categoria)
      def __str__(self):
          return self.titulo
