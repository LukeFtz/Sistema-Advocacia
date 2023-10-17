interface paragraph {
  text: string;
}

interface header {
  text: string;
  level: number;
}

interface list {
  style: "ordered" | "unordered";
  items: string[];
}

interface cheackList {
  items: {
    text: string;
    checked: boolean;
  }[];
}

interface link {
  link: string;
}

export interface autacaoType {
  id: number;
  nome: string;
  imagem: string;
  icone: string;
  conteudo: {
    blocks: [
      {
        type: "paragraph" | "Header" | "List" | "Checklist" | "Link";
        data: paragraph | header | list | cheackList | link;
      }
    ];
  };
}

export interface autacaoNavbar {
  id: number;
  nome: string;
  icone: string;
}

export interface atuacaoFrontPage {
  count: number;
  atuacao: {
    id: number;
    nome: string;
    icone: string;
  }[];
}
export interface artigosFrontPage {
  id: number;
  titulo: string;
  imagem: string;
}

export interface atuacaoGeral {
  id: number;
  nome: string;
  imagem: string;
}

export interface frontpage {
  atuacao: atuacaoFrontPage;
  artigos: artigosFrontPage[];
}

export interface diretrizAtuacaoPage {
  id: number;
  nome: string;
  descricao: string;
}

export interface AtuacaoMainPageType {
  id: number;
  nome: string;
  imagem: string;
  imagem_page: string;
  icone: string;
  conteudo: {
    blocks: [
      {
        type: "paragraph" | "Header" | "List" | "Checklist" | "Link";
        data: paragraph | header | list | cheackList | link;
      }
    ];
  };
}

export interface AtuacaoMainPage {
  diretrizes: diretrizAtuacaoPage[];
  atuacao: AtuacaoMainPageType;
  detail?: string;
}
