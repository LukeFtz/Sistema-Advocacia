from django.contrib import admin
from .models import Categoria, Artigo, ArticleRating,ArtigoCategoriaIntermediate, HiddenArtigo,HiddenMainCategoria,HiddenSubCategoria

class ArtigoAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'created_at','updated_at')

admin.site.register(Categoria)
admin.site.register(Artigo,ArtigoAdmin)
admin.site.register(ArticleRating)
admin.site.register(ArtigoCategoriaIntermediate)
admin.site.register(HiddenMainCategoria)
admin.site.register(HiddenSubCategoria)
admin.site.register(HiddenArtigo)