export interface selectImageComponent {
  setUrl: (url: string | null) => void;
  setModal: (modal: boolean) => void;
}

export interface pagination {
  pagination: {
    prev: null | number;
    next: null | number;
    current: string;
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
  results: imageType;
}
