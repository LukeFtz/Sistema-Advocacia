export interface selectImageComponent {
  setImage: (image: imageType | null) => void;
  setModal: (modal: boolean) => void;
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
