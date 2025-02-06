from django.db import models
from django.contrib.auth.models import User
from artigos.validators import validate_rating
from atuacao.validators import validate_icon_extension

class Categoria(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    icone = models.FileField(upload_to='artigos/icons/', validators=[validate_icon_extension])
    def __str__(self):
        return self.nome


class Artigo(models.Model):
      titulo = models.CharField(max_length=200,unique=True)
      descricao = models.CharField(max_length=300)
      imagem = models.ImageField(upload_to='artigos/')
      conteudo = models.JSONField()
      autor = models.ForeignKey(User, on_delete=models.SET_DEFAULT,default=1)
      categoria = models.ManyToManyField(Categoria,
                                         through="ArtigoCategoriaIntermediate",
                                         through_fields=('artigo','categoria'))
      created_at = models.DateTimeField(auto_now_add=True)
      updated_at = models.DateTimeField(auto_now=True)
      def __str__(self):
          return self.titulo


class ArtigoCategoriaIntermediate(models.Model):
    categoria=models.ForeignKey(Categoria, on_delete=models.SET_DEFAULT,default=2)
    artigo=models.ForeignKey(Artigo, on_delete=models.CASCADE)

    def __str__(self):
        return self.artigo


class HiddenMainCategoria(models.Model):
    nome = models.CharField(max_length=80, unique=True, name='nome')
    sigla = models.CharField(max_length=5, name='sigla', blank=True)
    
    def __str__(self):
        return self.nome


class HiddenSubCategoria(models.Model):
    nome = models.CharField(max_length=80, name='nome')
    main_categoria = models.ForeignKey(HiddenMainCategoria, on_delete=models.SET_DEFAULT, default=1)
    def __str__(self):
        return self.nome


class HiddenArtigo(models.Model):
      titulo = models.CharField(max_length=200)
      descricao = models.CharField(max_length=300)
      imagem = models.ImageField(upload_to='artigos/')
      conteudo = models.JSONField()
      autor = models.ForeignKey(User, on_delete=models.SET_DEFAULT,default=1)
      categoria = models.ForeignKey(HiddenSubCategoria, on_delete=models.SET_DEFAULT, default=1)
      created_at = models.DateTimeField(auto_now_add=True)
      updated_at = models.DateTimeField(auto_now=True)
      def __str__(self):
          return self.titulo


class ArticleRating(models.Model):
    ipaddress = models.GenericIPAddressField(unpack_ipv4=True)
    rating = models.DecimalField(validators=[validate_rating],max_digits=2,decimal_places=1)
    article = models.ForeignKey(Artigo, on_delete=models.CASCADE)
    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['ipaddress','article'], name='unique_rating')
        ]


class HiddenArticlesList:
    def __init__(self,id=None,category=None,symbol=None,subcategory=None):
        self.id=id
        self.category=category
        self.symbol=symbol
        self.subcategory=subcategory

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

class CategoriesListPage:
    def __init__(self,category,hidden_category):
        self.category=category
        self.hidden_category=hidden_category

class ArtigoPublishListPage:
    def __init__(self,category_id,category_name,fields):
        self.category_id=category_id
        self.category_name=category_name
        self.fields=fields

class HiddenArtigoPublishListPage:
    def __init__(self,hidden_category_id,hidden_category_name,fields):
        self.hidden_category_id=hidden_category_id
        self.hidden_category_name=hidden_category_name
        self.fields=fields

class HiddenSubcategoryPublishListPage:
    def __init__(self,hidden_category_id,hidden_category_name,fields):
        self.hidden_category_id=hidden_category_id
        self.hidden_category_name=hidden_category_name
        self.fields=fields

class ArtigosGeneralPage:
    def __init__(self,categoria,icone,artigos,paginacao,categoryList):
        self.categoria=categoria
        self.icone=icone
        self.artigos=artigos
        self.paginacao=paginacao
        self.categoryList=categoryList

class ArtigosCategoryList:
    def __init__(self,name,icon,data):
        self.name=name
        self.icon=icon
        self.data=data

class ArtigoMainPage:
    def __init__(self,id,titulo,descricao,imagem,conteudo,autor,categorias,rating,created_at,updated_at):
        self.id = id
        self.titulo = titulo
        self.descricao = descricao
        self.imagem = imagem
        self.conteudo = conteudo
        self.autor = autor
        self.categorias = categorias
        self.rating=rating
        self.created_at=created_at
        self.updated_at=updated_at

    @property
    def getDict(self):
        data={'descricao':self.descricao}
        return data

class ArtigosSitemap:
    def __init__(self,categoria,artigo):
        self.categoria=categoria
        self.artigo=artigo

    @property
    def getDict(self):
        data = {'categoria': self.categoria,'artigo':self.artigo}
        return data

class HiddenArtigosSitemap:
    def __init__(self,main_category,subcategory,article):
        self.main_category=main_category
        self.subcategory=subcategory
        self.article=article

    @property
    def getDict(self):
        data = {
            'main_category': self.main_category,
            'subcategory': self.subcategory,
            'article':self.article
        }
        return data