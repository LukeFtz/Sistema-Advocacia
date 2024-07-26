import { JSONContent } from "@tiptap/react";

export interface selectImageComponent {
  setImage: (image: imageType | null) => void;
  setModal: (modal: boolean) => void;
}

export interface textEdittComponent {
  content: JSONContent | null;
  setTextCont: (textContent: JSONContent | null) => void;
}

export interface pagination {
  pagination: {
    prev: null | number;
    next: null | number;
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

export interface diretrizListReq {
  id: number;
  nome: string;
  url: string;
}

export interface inputType {
  lenght: number;
  name: string;
  value: string;
  setValue: (texvalue: string) => void;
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

export interface diretrizContent {
  id: number;
  nome: string;
  atuacao: number;
  descricao: string;
  imagem: string;
  url: string;
  conteudo: JSONContent;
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

export interface updateDiretrizComponent {
  diretrizSelected: diretrizListReq;
  setDiretrizUpdated: (diretrizSelected: diretrizListReq | null) => void;
}

export interface createDiretrizComponent {
  atuacaoSelected: atuacaoListReq;
  setDiretrizCreated: (diretrizCreated: diretrizListReq | null) => void;
}

export interface btnClickComponent {
  valid: boolean;
  setClick: (click: boolean) => void;
}

export interface atuacaoContentType {
  data: atuacaoListReq[] | null;
  setAtuacaoSelectedReq: (atuacaoSelectedReq: atuacaoListReq | null) => void;
}

export interface diretrizContentType {
  data: atuacaoListReq[] | null;
  diretrizSelected: diretrizListReq | null;
  setDiretrizSelected: (diretrizSelected: diretrizListReq | null) => void;
  updateData: diretrizContent | null;
  setUpdateData: (updateData: diretrizContent | null) => void;
  diretrizUpdateBtn: boolean;
  setDiretrizUpdateBtn: (diretrizUpdateBtn: boolean) => void;
  atuacaoSelectedReq: atuacaoListReq;
}

export interface resDelete {
  id: number;
}
