class NavbarItem:
    def __init__(self,id,nome,icone):
        self.id=id
        self.nome=nome
        self.icone=icone

    @property
    def getDict(self):
        data={'id':self.id,'nome':self.nome,'icone':self.icone}
        return data

    @property
    def getId(self):
        return self.id
    @property
    def getTitulo(self):
        return self.nome
    @property
    def getImagem(self):
        return self.icone

class Sitemap:
    def __init__(self,atuacao,artigo):
        self.atuacao=atuacao
        self.artigo=artigo