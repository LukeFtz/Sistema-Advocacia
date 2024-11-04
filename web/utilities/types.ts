export interface paragraph {
  text: string;
}

export interface header {
  text: string;
  level: number;
}

export interface list {
  style: "ordered" | "unordered";
  items: string[];
}

export interface cheackList {
  text: string;
  checked: boolean;
}

export interface image {
  file: {
    url: string;
  };
  caption: string;
}

export interface link {
  link: string;
  meta: {
    title: string;
  };
}

export interface pagination {
  paginacao: {
    prev: null | number;
    next: null | number;
    current: string;
    range: number | string[] | string[];
  };
}

export type dataContent = {
  id: string;
  text?: string;
  level?: number;
  style?: "ordered" | "unordered";
  items?: cheackList[];
  checked?: boolean;
  link?: string;
  meta?: {
    title: string;
  };
  file?: {
    url: string;
  };
  caption?: string;
};
export interface iconItems {
  id: number;
  nome: string;
  icone: string;
}

export interface articleSitemapItems {
  categoria: string;
  artigo: string;
}

export interface atuacaoSitemapItems {
  categoria: string;
  atuacao: string;
}

export interface navbarType {
  atuacao: iconItems[];
  artigo: iconItems[];
}

export interface hiddenArticleSitemapItems {
  main_category: string;
  subcategory: string;
  article: string;
}

export interface sitemapType {
  atuacao: atuacaoSitemapItems[];
  artigo: articleSitemapItems[];
  artigo_cat: string[];
  atuacoes_cat: string[];
  hidden_artigo: hiddenArticleSitemapItems[];
}

export interface atuacaoFrontPage {
  count: number;
  atuacao: atuacaoGeral[];
}
export interface artigosFrontPage {
  id: number;
  titulo: string;
  imagem: string;
  categoria: string;
}

export interface atuacaoGeral {
  id: number;
  nome: string;
  imagem: string;
  icone: string;
}
export interface atuacaoGeralClient {
  id: number;
  nome: string;
  icone: string;
  imagem: string;
  hover: boolean;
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

export interface diretrizAtuacaoListComponent {
  atuacao: string;
  data: diretrizAtuacaoPage[];
}

export interface diretrizAtuacaoPageClient {
  id: number;
  nome: string;
  descricao: string;
  hover: boolean;
}

export interface AtuacaoMainPageType {
  id: number;
  nome: string;
  imagem: string;
  imagem_page: string;
  icone: string;
  conteudo: JSONContent;
  // conteudo: {
  //   blocks: [
  //     {
  //       type:
  //         | "paragraph"
  //         | "Header"
  //         | "List"
  //         | "Checklist"
  //         | "LinkTool"
  //         | "Image";
  //       data: dataContent;
  //     }
  //   ];
  // };
}

export interface textClean {
  type: "TEXT" | "PARAGRAPH" | "BOLD" | "LINK" | "ITALIC";
  content: string;
  href: string | null;
}

export interface AtuacaoMainPage {
  diretrizes: diretrizAtuacaoPage[];
  atuacao: AtuacaoMainPageType;
  list: iconItems[];
  detail?: string;
}

export interface items {
  id: number;
  nome: string;
}

export interface diretrizMainContentType {
  id: number;
  nome: string;
  imagem: string;
  descricao: string;
  conteudo: JSONContent;
  // conteudo: {
  //   blocks: [
  //     {
  //       type:
  //         | "paragraph"
  //         | "Header"
  //         | "List"
  //         | "Checklist"
  //         | "LinkTool"
  //         | "Image";
  //       data: dataContent;
  //     }
  //   ];
  // };
}

export interface DiretrizMainPage {
  diretrizesList: items[];
  diretriz: diretrizMainContentType;
  list: iconItems[];
  detail?: string;
}

export interface artigoGeneral {
  name: string;
  icon: string;
  data: {
    id: number;
    titulo: string;
    imagem: string;
  }[];
}

export interface artigoGeneralComponent {
  data: artigoGeneral[];
  artigos: string;
}

export interface artigosCategoryPage extends pagination {
  categoria: string;
  categoryList: categoryList[];
  icone: string;
  artigos: {
    id: number;
    titulo: string;
    imagem: string;
  }[];
}

// Review this attribute
export interface paginationComponent extends pagination {
  path: string;
}

export interface categoryList {
  nome: string;
  icone: string;
}

export interface articlePage extends ratingRes {
  id: number;
  titulo: string;
  descricao: string;
  imagem: string;
  descricao_imagem: string;
  fonte_imagem: string;
  conteudo: {
    blocks: [
      {
        type:
          | "paragraph"
          | "Header"
          | "List"
          | "Checklist"
          | "LinkTool"
          | "Image";
        data: dataContent;
      }
    ];
  };
  autor: string;
  categorias: categoryList[];
  created_at: string;
  updated_at: string;
}

export interface hiddenArticlePage extends ratingRes {
  id: number;
  titulo: string;
  descricao: string;
  imagem: string;
  conteudo: {
    blocks: [
      {
        type:
          | "paragraph"
          | "Header"
          | "List"
          | "Checklist"
          | "LinkTool"
          | "Image";
        data: dataContent;
      }
    ];
  };
  autor: string;
  hidden_maincategory: hiddenMainCategory;
  hidden_subcategory: hiddenSubcategory;
  created_at: string;
  updated_at: string;
}

export interface hiddenMainCategory {
  id: number;
  sigla: string;
}
export interface hiddenSubcategory {
  id: number;
  nome: string;
}

export interface ratingRes {
  rating: {
    count: number;
    value: number;
  };
}

export interface ratingComponent extends ratingRes {
  article: number;
}

export interface ratingData {
  article: number;
  rating: number;
}

export interface ratingReq {
  ipaddress: string;
  article: number;
  rating: number;
}

export interface starsNumbers {
  stars:
    | "NONE"
    | "HALF"
    | "ONE"
    | "ONE_HALF"
    | "TWO"
    | "TWO_HALF"
    | "THREE"
    | "THREE_HALF"
    | "FOUR"
    | "FOUR_HALF"
    | "FIVE";
}

export interface ipRes {
  ip: string;
}

export interface reviewItem {
  name: string;
  relativePublishTimeDescription: string;
  rating: number;
  text: {
    text: string;
    languageCode: string;
  };
  originalText: {
    text: string;
    languageCode: string;
  };
  authorAttribution: {
    displayName: string;
    uri: string;
    photoUri: string;
  };
  publishTime: string;
}

export interface reviewType {
  reviews: reviewItem[];
}

export interface JSONAttrs {
  checked?: boolean;
  alt?: string;
  src?: string;
  title?: string;
  link?: string;
}

export interface marksAttrs {
  rel: string;
  href: string;
  class: string;
  target: string;
}

export interface JSONText {
  marks?: {
    type: "bold" | "italic" | "link";
    attrs?: marksAttrs;
    [key: string]: any;
  }[];
  text: string;
}

export interface JSONContent {
  type?:
    | "doc"
    | "heading"
    | "text"
    | "paragraph"
    | "bulletList"
    | "listItem"
    | "taskList"
    | "taskItem"
    | "image"
    | "imagelink";
  attrs?: JSONAttrs;
  content?: JSONContent[];
  marks?: {
    type: "bold" | "italic" | "link";
    // attrs?: Record<string, any>;
    attrs?: marksAttrs;
    [key: string]: any;
  }[];
  text?: string;
  [key: string]: any;
}

export interface subcategoriesItems {
  id: number;
  titulo: string;
}

export interface subcategoriesList {
  id: number;
  name: string;
  items: subcategoriesItems[];
}

export interface hiddenContentSubCategoryItems {
  id: number;
  category: string;
  symbol: string;
  subcategory: subcategoriesList[];
}
