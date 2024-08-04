from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path, include
# from django_editorjs_fields.views import ImageUploadView
from rest_framework import routers
# from rest_framework.authtoken.views import obtain_auth_token

from geral.views import NavbarViewSet, MainPageFrontViewSet, SitemapViewSet, ImageManagerViewSet, AuthTokenPublish
from usuarios import views
from artigos.views import CategoriaViewSet, ArtigoViewSet, ArtigoByCategoryViewSet, \
    ArtigoFrontViewSet, ArtigoContentViewSet, ArtigoRatingViewSet
from atuacao.views import (AreaAtuacaoViewSet,
                           DiretrizViewSet,
                           DiretrizByAtuacaoViewSet,
                           AreaAtuacaoGeralViewSet,
                           AtuacaoPageViewSet, AtuacaoSummaryViewSet, AreaAtuacaoGeralWebPageViewSet)
# from django.views.decorators.csrf import csrf_protect, csrf_exempt
# from django.conf.urls.static import static
# from django.conf import settings

router = routers.DefaultRouter()
artigos_router = routers.DefaultRouter()
atuacao_router = routers.DefaultRouter()
geral_router = routers.DefaultRouter()

router.register(r'users', views.UserViewSet)
router.register(r'groups', views.GroupViewSet)

artigos_router.register(r'category', CategoriaViewSet)
artigos_router.register(r'artigo', ArtigoViewSet, basename='artigo')
# artigos_router.register(r'frontpage', ArtigoFrontViewSet.as_view(), basename='artigo')
# artigos_router.register(r'artigo/<int:category>/', ArtigoByCategoryViewSet.as_view(), basename='artigo')
# geral_router.register(r'navbar', NavbarViewSet.as_view())

atuacao_router.register(r'geral', AreaAtuacaoGeralViewSet)
atuacao_router.register(r'web/geral', AreaAtuacaoGeralWebPageViewSet)
atuacao_router.register(r'atuacao', AreaAtuacaoViewSet)
atuacao_router.register(r'diretriz', DiretrizViewSet)

geral_router.register(r'image', ImageManagerViewSet)

admin.site.site_header='NP Advocacia - Admin'
admin.site.site_title='NP Advocacia'
admin.site.index_title='NP Admin'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', AuthTokenPublish.as_view()),
    path('api/', include(router.urls)),

    path('api/artigos/', include(artigos_router.urls)),
    path('api/artigos/categoria/<str:category>', ArtigoByCategoryViewSet.as_view()),
    path('api/artigos/frontpage/', ArtigoFrontViewSet.as_view()),
    path('api/artigos/titulo/<str:artigo>', ArtigoContentViewSet.as_view()),
    path('api/artigos/avaliacao', ArtigoRatingViewSet.as_view()),

    path('api/geral/navbar/', NavbarViewSet.as_view()),
    path('api/geral/frontpage/', MainPageFrontViewSet.as_view()),
    path('api/geral/sitemap/', SitemapViewSet.as_view()),
    path('api/geral/', include(geral_router.urls)),

    path('api/areaatuacao/', include(atuacao_router.urls)),
    path('api/areaatuacao/diretriz/<str:atuacao>/<str:diretriz>', DiretrizByAtuacaoViewSet.as_view()),
    path('api/areaatuacao/main/<str:atuacao>/', AtuacaoPageViewSet.as_view()),
    path('api/areaatuacao/summary', AtuacaoSummaryViewSet.as_view()),

    # path('api/article/upload/', UploadArticleImages.as_view()),
    # path('editorjs/', include('django_editorjs_fields.urls')),
    # path('api/editorjs/', ImageUploadView.as_view()),
    # path('artigos/<category>/', ArtigoByCategoryViewSet.as_view())
    # path('media/artigos_media/', upload_image_view.as_view({'update':'create'}))
    # path('media/artigos_media/', csrf_exempt(upload_image_view))
]
# ]+static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)