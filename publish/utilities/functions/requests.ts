import { atuacaoListReq, imageGetReq, imageType } from "../types";

export const getImagesList = async () => {
  const res = await fetch("/api/image", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: imageGetReq | null = await res.json();
  return data;
};

export const postImages = async (body: FormData) => {
  const res = await fetch("/api/image", {
    method: "POST",
    body,
  });
  const data: imageType | null = await res.json();
  return data;
};

export const getAtuacaoList = async () => {
  const res = await fetch("/api/atuacao", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: atuacaoListReq[] | null = await res.json();
  return data;
};
