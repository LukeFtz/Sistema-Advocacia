from django.contrib import admin
from .models import Categoria, Artigo, ArticleRating

admin.site.register(Categoria)
admin.site.register(Artigo)
admin.site.register(ArticleRating)
