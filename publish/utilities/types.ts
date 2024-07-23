import { JSONContent } from "@tiptap/react";

export interface selectImageComponent {
  setImage: (image: imageType | null) => void;
  setModal: (modal: boolean) => void;
}

export interface textEdittComponent {
  setPost: (post: boolean) => void;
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

export interface inputType {
  lenght: number;
  name: string;
  value: string;
  setValue: (texvalue: string) => void;
}
