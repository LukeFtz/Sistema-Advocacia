from django.contrib import admin
from .models import Categoria, Artigo, ArticleRating,ArtigoCategoriaIntermediate, HiddenArtigo,HiddenArtigoCategoriaIntermediate,HiddenCategoria

class ArtigoAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'created_at','updated_at')

admin.site.register(Categoria)
admin.site.register(Artigo,ArtigoAdmin)
admin.site.register(ArticleRating)
admin.site.register(ArtigoCategoriaIntermediate)
admin.site.register(HiddenCategoria)
admin.site.register(HiddenArtigo)
admin.site.register(HiddenArtigoCategoriaIntermediate)