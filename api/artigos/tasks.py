from .models import Artigo,ArtigoCategoriaIntermediate,Categoria,HiddenArtigo,HiddenSubCategoria

def transferArticlesToHiddenArticles():
    hidden_category_obj=HiddenSubCategoria.objects.get(id=1)
    category_id=Categoria.objects.get(nome="Áreas Gerais")
    article_relations=ArtigoCategoriaIntermediate.objects.filter(categoria=category_id).values("artigo")
    ids_list=[]
    for item in article_relations:
        ids_list.append(item.get('artigo'))
    articles=Artigo.objects.filter(pk__in=ids_list)
    for article in articles:
        hiddenarticle=HiddenArtigo(
            titulo=getattr(article,'titulo'),
            descricao=getattr(article,'descricao'),
            imagem=getattr(article,'imagem'),
            conteudo=getattr(article,'conteudo'),
            autor=getattr(article,'autor'),
            categoria=hidden_category_obj,
            created_at=getattr(article,'created_at'),
            updated_at=getattr(article,'updated_at'),
        )
        hiddenarticle.save()
        article.delete()

def transferHiddenArticlesToArticles():
    category_id=Categoria.objects.get(nome="Áreas Gerais")
    hidden_article_list=HiddenArtigo.objects.all()
    for hidden_article in hidden_article_list:
        article=Artigo(
            titulo=getattr(hidden_article,'titulo'),
            descricao=getattr(hidden_article,'descricao'),
            imagem=getattr(hidden_article,'imagem'),
            conteudo=getattr(hidden_article,'conteudo'),
            autor=getattr(hidden_article,'autor'),
            created_at=getattr(hidden_article,'created_at'),
            updated_at=getattr(hidden_article,'updated_at'),
        )
        article.save()
        article.categoria.set([category_id])
        article.save()
        hidden_article.delete()