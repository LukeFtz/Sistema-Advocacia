from django.contrib import admin
from .models import Categoria, Artigo, ArticleRating,ArtigoCategoriaIntermediate

class ArtigoAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'created_at','updated_at')
    # change_list_template = 'admin/change_list_articles.html'
    # change_form_template = 'admin/change_articles.html'
    # def get_osm_info(self):
    #     # ...
    #     pass
    #
    # def change_view(self, request, object_id, form_url=change_form_template, extra_context=None):
    #     extra_context = extra_context or {}
    #     extra_context["osm_data"] = self.get_osm_info()
    #     return super().change_view(
    #         request,
    #         object_id,
    #         form_url,
    #         extra_context=extra_context,
    #     )
    #
    # def add_view(self, request, form_url=change_form_template, extra_context=None):
    #     extra_context = extra_context or {}
    #     extra_context["osm_data"] = self.get_osm_info()
    #     return super().change_view(
    #         request,
    #         form_url,
    #         extra_context=extra_context,
    #     )

admin.site.register(Categoria)
admin.site.register(Artigo,ArtigoAdmin)
admin.site.register(ArticleRating)
admin.site.register(ArtigoCategoriaIntermediate)
