from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path, include
from rest_framework import routers

from geral.views import NavbarViewSet,MainPageFrontViewSet
from usuarios import views
from artigos.views import CategoriaViewSet, ArtigoViewSet, ArtigoByCategoryViewSet, \
    ArtigoFrontViewSet, ArtigoContentViewSet
from atuacao.views import (AreaAtuacaoViewSet,
                           DiretrizViewSet,
                           DiretrizByAtuacaoViewSet,
                           AreaAtuacaoGeralViewSet,
                           AtuacaoPageViewSet)
# from django.views.decorators.csrf import csrf_protect, csrf_exempt
# from django.conf.urls.static import static
# from django.conf import settings

router = routers.DefaultRouter()
artigos_router = routers.DefaultRouter()
atuacao_router = routers.DefaultRouter()
geral_router = routers.DefaultRouter()

router.register(r'users', views.UserViewSet)
router.register(r'groups', views.GroupViewSet)

artigos_router.register(r'categorias', CategoriaViewSet)
artigos_router.register(r'artigo', ArtigoViewSet, basename='artigo')
# artigos_router.register(r'frontpage', ArtigoFrontViewSet.as_view(), basename='artigo')
# artigos_router.register(r'artigo/<int:category>/', ArtigoByCategoryViewSet.as_view(), basename='artigo')
# geral_router.register(r'navbar', NavbarViewSet.as_view())

atuacao_router.register(r'geral', AreaAtuacaoGeralViewSet)
atuacao_router.register(r'atuacao', AreaAtuacaoViewSet)
atuacao_router.register(r'diretriz', DiretrizViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include(router.urls)),

    path('artigos/', include(artigos_router.urls)),
    path('artigos/categoria/<str:category>/', ArtigoByCategoryViewSet.as_view()),
    path('artigos/<str:artigo>', ArtigoContentViewSet.as_view()),
    path('artigos/frontpage/', ArtigoFrontViewSet.as_view()),

    path('geral/navbar/', NavbarViewSet.as_view()),
    path('geral/frontpage/', MainPageFrontViewSet.as_view()),

    path('areaatuacao/', include(atuacao_router.urls)),
    path('areaatuacao/diretriz/<str:atuacao>/<str:diretriz>', DiretrizByAtuacaoViewSet.as_view()),
    path('areaatuacao/main/<str:atuacao>/', AtuacaoPageViewSet.as_view()),

    path('editorjs/', include('django_editorjs_fields.urls')),

    # path('artigos/<category>/', ArtigoByCategoryViewSet.as_view())
    # path('media/artigos_media/', upload_image_view.as_view({'update':'create'}))
    # path('media/artigos_media/', csrf_exempt(upload_image_view))
# ]
]+static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)