import { JSONContent } from "@tiptap/react";
import { ChangeEvent } from "react";

export interface selectImageComponent {
  setImage: (image: imageType | null) => void;
  setModal: (modal: boolean) => void;
}

export interface textEdittComponent {
  allowed: boolean;
  content: JSONContent | null;
  setTextCont: (textContent: JSONContent | null) => void;
}

export interface pagination {
  pagination: {
    previous: null | string;
    next: null | string;
    current: number;
    range: number[];
  };
}

export interface imageType {
  id: number;
  image: string;
  alt: string;
  title: string;
}

export interface imageGetReq extends pagination {
  results: imageType[];
}

export interface atuacaoListReq {
  id: number;
  nome: string;
  url: string;
}

export interface diretrizListItem {
  id: number;
  nome: string;
}

export interface diretrizList {
  diretriz_id: number;
  diretriz_name: string;
  fields: diretrizListItem[];
}

export interface categoriaListReq {
  id: number;
  nome: string;
  destaque_id: number;
}

export interface hiddenCategoriaListReq {
  id: number;
  nome: string;
  sigla: string;
}

export interface hiddenSubcategoryItem {
  id: number;
  nome: string;
}

export interface hiddenSubcategoriaListReq {
  // id: number;
  // nome: string;
  // main_categoria: number;
  hidden_category_id: number;
  hidden_category_name: string;
  fields: hiddenSubcategoryItem[];
}

export interface hiddenSubcategoriaItem {
  id: number;
  nome: string;
  main_categoria: number;
  hidden_categories_list: hiddenSubcategoryItem[];
}

export interface hiddenSubcategoriaContent extends hiddenSubcategoriaListReq {
  hidden_categories_list: hiddenCategoriaListReq[];
}

export interface categoriesListReq {
  category: categoriaListReq[];
  hidden_category: hiddenCategoriaListReq[];
}

export interface artigoListItem {
  id: number;
  titulo: string;
}

export interface articleListCard {
  category_id: number;
  category_name: string;
  fields: artigoListItem[];
}

export interface hiddenArtigoListReq {
  id: number;
  titulo: string;
  url: string;
  categoria: number;
}

export interface hiddenArticleItem {
  id: number;
  titulo: string;
}

export interface hiddenArticleList {
  hidden_category_id: number;
  hidden_category_name: string;
  fields: hiddenArticleItem[];
}

export interface inputType {
  lenght: number;
  name: string;
  value: string;
  setValue: (texvalue: string) => void;
}

export interface checkboxType {
  value: boolean;
  setValue: (value: boolean) => void;
}

export interface inputClientType {
  name: string;
  value: string;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export interface inputServerType {
  name: string;
}

export interface atuacaoContent {
  id: number;
  nome: string;
  imagem: string;
  imagem_page: string;
  icone: string;
  url: string;
  conteudo: JSONContent;
}

export interface categoriaContent {
  id: number;
  nome: string;
  url: string;
  icone: string;
}

export interface hiddenCategoriaContent {
  id: number;
  nome: string;
  sigla: string;
}

export interface atuacaoListItem {
  id: number;
  nome: string;
}
export interface diretrizContent {
  id: number;
  nome: string;
  atuacao: number;
  descricao: string;
  imagem: string;
  url: string;
  conteudo: JSONContent;
  atuacao_list: atuacaoListItem[];
}

export interface categoryListItem {
  id: number;
  nome: string;
}

export interface artigoContent {
  id: number;
  titulo: string;
  descricao: string;
  imagem: string;
  autor: {
    first_name: string;
    last_name: string;
  };
  categoria: number[];
  url: string;
  destaque_id: number;
  conteudo: JSONContent;
  categories_list: categoryListItem[];
}

export interface hiddenArtigoContent {
  id: number;
  titulo: string;
  descricao: string;
  imagem: string;
  autor: {
    first_name: string;
    last_name: string;
  };
  categoria: number;
  url: string;
  destaque_id: number;
  conteudo: JSONContent;
  hidden_maincategory: categoryListItem;
  hidden_categories_list: categoryListItem[];
  hidden_subcategories_list: categoryListItem[];
}

export interface deleteComponentType {
  type:
    | "ARTICLE"
    | "ACTUATION"
    | "ARTICLE_CATEGORY"
    | "GUIDELINE_ACTUATION"
    | "HIDDEN_ARTICLE"
    | "HIDDEN_ARTICLE_CATEGORY"
    | "HIDDEN_ARTICLE_SUBCATEGORY";
  name: string;
  setModal: (modal: boolean) => void;
  setConfirm: (confirm: boolean) => void;
}

export interface createAtuacaoComponent {
  setAtuacaoCreated: (atuacaoCreated: atuacaoListReq | null) => void;
  setModal: (modal: boolean) => void;
}

export interface updateAtuacaoComponent {
  atuacaoSelected: atuacaoListReq;
  setAtuacaoUpdated: (atuacaoUpdated: atuacaoListReq | null) => void;
  setModal: (modal: boolean) => void;
}

// export interface updateDiretrizComponent {
//   diretrizSelected: diretrizListReq;
//   setDiretrizUpdated: (diretrizSelected: diretrizListReq | null) => void;
// }

// export interface createDiretrizComponent {
//   atuacaoSelected: atuacaoListReq;
//   setDiretrizCreated: (diretrizCreated: diretrizListReq | null) => void;
// }

export interface btnClickComponent {
  valid: boolean;
  setClick: (click: boolean) => void;
}

export interface btnLinkComponent {
  valid: boolean;
  link: string;
}

export interface btnSubmitComponent {
  valid: boolean;
}

export interface atuacaoContentType extends userAuthData {
  data: atuacaoListReq[] | null;
  setAtuacaoSelectedReq: (atuacaoSelectedReq: atuacaoListReq | null) => void;
}

// export interface diretrizContentType extends userAuthData {
//   data: atuacaoListReq[] | null;
//   diretrizSelected: diretrizListReq | null;
//   setDiretrizSelected: (diretrizSelected: diretrizListReq | null) => void;
//   updateData: diretrizContent | null;
//   setUpdateData: (updateData: diretrizContent | null) => void;
//   diretrizUpdateBtn: boolean;
//   setDiretrizUpdateBtn: (diretrizUpdateBtn: boolean) => void;
//   atuacaoSelectedReq: atuacaoListReq;
// }

// export interface artigoContentType extends userAuthData {
//   data: artigoListReq[] | null;
//   artigoSelected: artigoListReq | null;
//   setArtigoSelected: (artigoSelected: artigoListReq | null) => void;
//   updateData: artigoContent | null;
//   setUpdateData: (updateData: artigoContent | null) => void;
//   artigoUpdateBtn: boolean;
//   setArtigoUpdateBtn: (artigoUpdateBtn: boolean) => void;
//   categoriaSelectedReq: categoriaListReq;
// }

export interface hiddenArtigoContentType extends userAuthData {
  data: hiddenArtigoListReq[] | null;
  hiddenArtigoSelected: hiddenArtigoListReq | null;
  setHiddenArtigoSelected: (
    hiddenArtigoSelected: hiddenArtigoListReq | null
  ) => void;
  updateHiddenData: hiddenArtigoContent | null;
  setUpdateHiddenData: (updateHiddenData: hiddenArtigoContent | null) => void;
  hiddenArtigoUpdateBtn: boolean;
  setHiddenArtigoUpdateBtn: (hiddenArtigoUpdateBtn: boolean) => void;
  hiddenSubcategoriaSelectedReq: hiddenSubcategoriaListReq;
}

export interface categoriaContentType extends userAuthData {
  data: categoriaListReq[] | null;
  categoriaSelectedReq: categoriaListReq | null;
  setCategoriaSelectedReq: (
    categoriaSelectedReq: categoriaListReq | null
  ) => void;
}

export interface hiddenCategoriaContentType extends userAuthData {
  data: hiddenCategoriaListReq[] | null;
  hiddenCategoriaSelectedReq: hiddenCategoriaListReq | null;
  setHiddenCategoriaSelectedReq: (
    hiddenCategoriaSelectedReq: hiddenCategoriaListReq | null
  ) => void;
}

export interface hiddenSubcategoriaContentType extends userAuthData {
  data: hiddenSubcategoriaListReq[] | null;
  mainCategoria: number;
  hiddenSubcategoriaSelectedReq: hiddenSubcategoriaListReq | null;
  setHiddenSubcategoriaSelectedReq: (
    hiddenSubcategoriaSelectedReq: hiddenSubcategoriaListReq | null
  ) => void;
}

export interface createCategoriaComponent {
  setCategoriaCreated: (categoriaCreated: categoriaListReq | null) => void;
  setModal: (modal: boolean) => void;
}

export interface createHiddenCategoriaComponent {
  setHiddenCategoriaCreated: (
    hiddenCategoriaCreated: hiddenCategoriaListReq | null
  ) => void;
  setModal: (modal: boolean) => void;
}

export interface createHiddenSubcategoriaComponent {
  mainCategoria: number;
  setHiddenSubcategoriaCreated: (
    hiddenSubcategoriaCreated: hiddenSubcategoriaListReq | null
  ) => void;
  setModal: (modal: boolean) => void;
}

export interface updateCategoriaComponent {
  categoriaSelected: categoriaListReq;
  setCategoriaUpdated: (categoriaUpdated: categoriaListReq | null) => void;
  setModal: (modal: boolean) => void;
}

export interface updateHiddenCategoriaComponent {
  hiddenCategoriaSelected: hiddenCategoriaListReq;
  setHiddenCategoriaUpdated: (
    hiddenCategoriaUpdated: hiddenCategoriaListReq | null
  ) => void;
  setModal: (modal: boolean) => void;
}

export interface updateHiddenSubcategoriaComponent {
  hiddenSubcategoriaSelected: hiddenSubcategoriaListReq;
  setHiddenSubCategoriaUpdated: (
    hiddenCategoriaUpdated: hiddenSubcategoriaListReq | null
  ) => void;
  setModal: (modal: boolean) => void;
}

export interface resDelete {
  id: number;
}

export interface reqAuth {
  username: string;
  password: string;
}

export interface resAuth {
  token: string;
}

// export interface updateArtigoComponent {
//   artigoSelected: artigoListReq;
//   setArtigoUpdated: (artigoSelected: artigoListReq | null) => void;
// }

export interface updateHiddenArtigoComponent {
  hiddenArtigoSelected: hiddenArtigoListReq;
  setHiddenArtigoUpdated: (
    hiddenArtigoSelected: hiddenArtigoListReq | null
  ) => void;
}

// export interface createArtigoComponent {
//   categoriaSelected: categoriaListReq;
//   setArtigoCreated: (artigoCreated: artigoListReq | null) => void;
// }

export interface createHiddenArtigoComponent {
  subcategoriaSelected: hiddenSubcategoriaListReq;
  setHiddenArtigoCreated: (
    hiddenArtigoCreated: hiddenArtigoListReq | null
  ) => void;
}

export interface buttonPaginationNavigationType {
  able: boolean;
  text: string;
  setClick: (click: boolean) => void;
}

export interface paginationUpdateComponent extends pagination {
  setNewData: (newData: imageGetReq | null) => void;
}

export interface userAuthData {
  role: ("Administrativo" | "Publicacao")[];
}
