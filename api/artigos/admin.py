from django.contrib import admin
from .models import Categoria, Artigo

class ArtigoAdmin(admin.ModelAdmin):
    change_list_template = 'admin/change_list_articles.html'
    change_form_template = 'admin/change_articles.html'

    def get_osm_info(self):
        # ...
        pass

    def change_view(self, request, object_id, form_url="", extra_context=None):
        extra_context = extra_context or {}
        extra_context["osm_data"] = self.get_osm_info()
        return super().change_view(
            request,
            object_id,
            form_url,
            extra_context=extra_context,
        )

    # def add_view(self, request, form_url="", extra_context=None):
    #     extra_context = extra_context or {}
    #     extra_context["osm_data"] = self.get_osm_info()
    #     return super().change_view(
    #         request,
    #         form_url,
    #         extra_context=extra_context,
    #     )


admin.site.register(Categoria)
admin.site.register(Artigo, ArtigoAdmin)
