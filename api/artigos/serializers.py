import json

from django.contrib.auth.models import User
from rest_framework.fields import DictField, IntegerField
from django.db.models import Avg, Q

from .models import Categoria, Artigo, ArticleRating, HiddenArtigo, HiddenMainCategoria, HiddenSubCategoria
from rest_framework import serializers

class UserSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = User
        fields = ['first_name', 'last_name']

class CategoriaSerializer(serializers.ModelSerializer):
    destaque_id = serializers.SerializerMethodField()
    def get_destaque_id(self, obj):
        category = Categoria.objects.get(nome="Destaques")
        try:
            return category.id
        except:
            return None
    class Meta:
        model = Categoria
        fields = ['id','nome','url','icone','destaque_id']

class CategoriaListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = ['id','nome','url']


class HiddenCategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = HiddenMainCategoria
        fields = ['id','nome','sigla','url']


class CategoriasGetSerializer(serializers.Serializer):
    category = serializers.JSONField()
    hidden_category = serializers.JSONField()


class HiddenSubCategoriaSerializer(serializers.ModelSerializer):
    hidden_categories_list = serializers.SerializerMethodField()

    def get_hidden_categories_list(self, obj):
        category=HiddenMainCategoria.objects.all().values('id','nome').order_by("nome")
        try:
            return category
        except:
            return None

    class Meta:
        model = HiddenSubCategoria
        fields = ['id','nome','main_categoria','hidden_categories_list']


class HiddenSubCategoriaListSerializer(serializers.Serializer):
    hidden_category_id = serializers.IntegerField()
    hidden_category_name = serializers.CharField(max_length=80)
    fields = serializers.JSONField()

# class HiddenSubCategoriaListSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = HiddenSubCategoria
#         fields = ['id','nome','main_categoria']


class HiddenArtigoPublishSerializer(serializers.ModelSerializer):
    # autor = UserSerializer()
    hidden_maincategory = serializers.SerializerMethodField()
    hidden_categories_list = serializers.SerializerMethodField()
    hidden_subcategories_list = serializers.SerializerMethodField()

    def get_hidden_maincategory(self, obj):
        # category=HiddenSubCategoria.objects.all().values('id','nome').order_by("nome")
        subcategory=HiddenSubCategoria.objects.filter(id=obj.categoria.id).values('main_categoria').first()
        main_category=HiddenMainCategoria.objects.filter(id=subcategory['main_categoria']).values('id','nome').first()
        try:
            return main_category
        except:
            return None
            
    def get_hidden_categories_list(self, obj):
        # category=HiddenSubCategoria.objects.all().values('id','nome').order_by("nome")
        main_category=HiddenMainCategoria.objects.all().values('id','nome').order_by("nome")
        try:
            return main_category
        except:
            return None

    def get_hidden_subcategories_list(self, obj):
        # category=HiddenSubCategoria.objects.all().values('id','nome').order_by("nome")
        subcategory=HiddenSubCategoria.objects.filter(id=obj.categoria.id).values('main_categoria').first()
        category=HiddenSubCategoria.objects.filter(main_categoria=subcategory['main_categoria']).values('id','nome').order_by("nome")
        try:
            return category
        except:
            return None

    def to_internal_value(self, data):
        titulo = data.get("titulo")
        categoria = data.get("categoria")
        descricao = data.get("descricao")
        imagem = data.get("imagem")
        conteudo = data.get("conteudo")
        user = self.context['request'].user

        data={}

        if titulo:
            data.update({'titulo': titulo})
        if categoria:
            category=HiddenSubCategoria.objects.get(id=int(categoria))
            data.update({'categoria': category})
        if descricao:
            data.update({'descricao': descricao})
        if imagem:
            data.update({'imagem': imagem})
        if conteudo:
            data.update({'conteudo': json.loads(conteudo)})
        if user:
            autor=User.objects.get(id=user.pk)
            data.update({'autor': autor})
        return data
    
    class Meta:
        model = HiddenArtigo
        fields = ['id', 'titulo', 'categoria','descricao','imagem','conteudo','autor','hidden_maincategory','hidden_categories_list','hidden_subcategories_list']


# class HiddenArtigoPublishListSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = HiddenArtigo
#         fields = ['id', 'titulo', 'categoria']
class HiddenArtigoPublishListSerializer(serializers.Serializer):
    hidden_category_id = serializers.IntegerField()
    hidden_category_name = serializers.CharField(max_length=80)
    fields = serializers.JSONField()


class HiddenArtigoWebSerializer(serializers.ModelSerializer):
    hidden_maincategory = serializers.SerializerMethodField()
    hidden_subcategory = serializers.SerializerMethodField()

    def get_hidden_maincategory(self, obj):
        subcategory=HiddenSubCategoria.objects.filter(id=obj.categoria.id).values('main_categoria').first()
        main_category=HiddenMainCategoria.objects.filter(id=subcategory['main_categoria']).values('id','sigla').first()
        try:
            return main_category
        except:
            return None
            
    def get_hidden_subcategory(self, obj):
        subcategory=HiddenSubCategoria.objects.filter(id=obj.categoria.id).values('id','nome').first()
        try:
            return subcategory
        except:
            return None
        
    class Meta:
        model = HiddenArtigo
        fields = ['id', 'titulo', 'descricao','imagem','conteudo','autor','hidden_maincategory','hidden_subcategory','created_at','updated_at']


class ArtigoPublishSerializer(serializers.ModelSerializer):
    # autor = UserSerializer()
    destaque_id = serializers.SerializerMethodField()
    categories_list = serializers.SerializerMethodField()
    def get_destaque_id(self, obj):
        category=Categoria.objects.get(nome="Destaques")
        try:
            return category.id
        except:
            return None
    def get_categories_list(self, obj):
        category=Categoria.objects.filter(~Q(nome="Gerais")&~Q(nome="Destaques")).values('id','nome')
        try:
            return category
        except:
            return None

    def to_internal_value(self, data):
        titulo = data.get("titulo")
        categoria = data.get("categoria")
        descricao = data.get("descricao")
        imagem = data.get("imagem")
        conteudo = data.get("conteudo")
        # autor = data.autor
        user = self.context['request'].user

        data={}

        if titulo:
            data.update({'titulo': titulo})
        if categoria:
            try:
                cat=categoria.strip('[').rstrip(']').split(',')
                int_list=[int(x) for x in cat]
                data.update({'categoria': int_list})
            except:
                data.update({'categoria': categoria})
        if descricao:
            data.update({'descricao': descricao})
        if imagem:
            data.update({'imagem': imagem})
        if conteudo:
            data.update({'conteudo': json.loads(conteudo)})
        if user:
            autor=User.objects.get(id=user.pk)
            data.update({'autor': autor})

        return data
    class Meta:
        model = Artigo
        fields = ['id', 'titulo', 'categoria','descricao','imagem','conteudo','autor','destaque_id','categories_list']

class ArtigoPublishListSerializer(serializers.Serializer):
    category_id = serializers.IntegerField()
    category_name = serializers.CharField(max_length=80)
    fields = serializers.JSONField()

# class ArtigoPublishListSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Artigo
#         fields = ['id', 'titulo', 'url']

class ArtigoSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField()
    titulo = serializers.CharField(max_length=200)
    imagem = serializers.CharField(max_length=500)
    class Meta:
        model = Artigo
        fields = ['id', 'titulo','imagem']

class PaginationField(DictField):
    prev = IntegerField()
    next = IntegerField()
    current = IntegerField()

class ArtigoGeneralSerializer(serializers.Serializer):
    categoria = serializers.CharField(max_length=80)
    icone = serializers.CharField(max_length=200)
    artigos = serializers.JSONField()
    paginacao = serializers.JSONField()
    categoryList = serializers.JSONField()

class ArtigoMainSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    titulo = serializers.CharField(max_length=200)
    descricao = serializers.CharField(max_length=300)
    imagem = serializers.CharField(max_length=300)
    conteudo = serializers.JSONField()
    autor = serializers.CharField(max_length=100)
    categorias = serializers.JSONField()
    rating = serializers.JSONField()
    created_at = serializers.DateTimeField()
    updated_at = serializers.DateTimeField()

class ArtigoByCategorySerializer(serializers.Serializer):
    name = serializers.CharField(max_length=80)
    icon = serializers.CharField(max_length=200)
    data = serializers.JSONField()

class ArtigoRatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artigo
        fields = ['id']

class ArticleRatingSerializer(serializers.Serializer):
    ipaddress = serializers.IPAddressField()
    rating = serializers.DecimalField(max_digits=2, decimal_places=1)
    article = serializers.PrimaryKeyRelatedField(read_only=True)

    def to_internal_value(self, data):
        ipaddress = data.ipaddress
        rating = data.rating
        article = data.article

        # Perform the data validation.
        if not ipaddress:
            raise serializers.ValidationError({
                'ipaddress': 'This field is required.'
            })
        if not rating:
            raise serializers.ValidationError({
                'rating': 'This field is required.'
            })
        if not article:
            raise serializers.ValidationError({
                'article': 'May not be more than 10 characters.'
            })

        return {
            'ipaddress': ipaddress,
            'rating': rating,
            'article': article
        }

    def to_representation(self, instance):
        rating = ArticleRating.objects.filter(article=instance.article).aggregate(Avg("rating", default=0))
        count = ArticleRating.objects.filter(article=instance.article).count()
        return {
            'rating': {'value':round(rating['rating__avg'], 1),'count': count}
        }

    def create(self, validated_data):
        return ArticleRating.objects.create(**validated_data)

    def update(self, instance, validated_data):
        instance.ipaddress = validated_data.get('ipaddress', instance.ipaddress)
        instance.rating = validated_data.get('rating', instance.rating)
        instance.article = validated_data.get('article', instance.article)
        instance.save()
        return instance


class HiddenContentWebSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    category = serializers.CharField(max_length=80)
    symbol = serializers.CharField(max_length=5)
    subcategory = serializers.JSONField()