import { User } from "next-auth";
import {
  articleListCard,
  artigoContent,
  artigoListReq,
  atuacaoContent,
  atuacaoListReq,
  categoriaContent,
  categoriaListReq,
  categoriesListReq,
  diretrizContent,
  diretrizList,
  diretrizListReq,
  hiddenArticleList,
  hiddenArtigoContent,
  hiddenArtigoListReq,
  hiddenCategoriaContent,
  hiddenCategoriaListReq,
  hiddenSubcategoriaContent,
  hiddenSubcategoriaItem,
  hiddenSubcategoriaListReq,
  imageGetReq,
  imageType,
  reqAuth,
  resAuth,
  resDelete,
} from "../types";
import {
  ARTIGO_END_POINT,
  AUTH_END_POINT,
  FULL_ATUACAO_END_POINT,
  HIDDEN_ARTIGO_END_POINT,
  LINK_AUTH_SIGNIN,
  LIST_ATUACAO_END_POINT,
  LIST_CATEGORIA_END_POINT,
  LIST_DIRETRIZ_END_POINT,
  LIST_HIDDEN_SUBCATEGORIA_END_POINT,
} from "../constants";
import { auth } from "@/root/auth";
import { redirect } from "next/navigation";

export const userAuth = async (body: reqAuth) => {
  try {
    const res = await fetch(process.env.API_HOST + AUTH_END_POINT, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(body),
    });
    const data: User = await res.json();
    if (data.not_found) {
      return null;
    }
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
  // const res = await fetch("/api/authentication/token", {
  //   method: "POST",
  //   body: JSON.stringify(body),
  // });
  // const data: User = await res.json();
  // return data;
};

export const getImagesList = async () => {
  const res = await fetch("/api/image", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: imageGetReq | null = await res.json();
  return data;
};

export const getImagesListPage = async (path: string) => {
  const url = encodeURIComponent(path);
  const res = await fetch("/api/image?url=" + url, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: imageGetReq | null = await res.json();
  return data;
};

export const postImages = async (body: FormData) => {
  // console.log(body);
  const res = await fetch("/api/image", {
    method: "POST",
    body,
  });
  const data: imageType | null = await res.json();
  return data;
};

export const getAtuacaoList = async () => {
  // const res = await fetch("/api/atuacao", {
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  // });
  // const data: atuacaoListReq[] | null = await res.json();
  // return data;

  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(process.env.API_HOST + LIST_ATUACAO_END_POINT, {
      headers: {
        "Content-Type": "application/json",
        Authorization: "Token " + session.user.access_token,
      },
      cache: "no-store",
    });
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: atuacaoListReq[] = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const postAtuacao = async (body: FormData) => {
  const res = await fetch("/api/atuacao", {
    method: "POST",
    body,
  });
  const data: atuacaoContent | null = await res.json();
  return data;
};

export const getAtuacaoItem = async (id: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + FULL_ATUACAO_END_POINT + id,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: atuacaoContent = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const deleteAtuacaoItem = async (id: number) => {
  const res = await fetch("/api/atuacao/item?id=" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: resDelete | null = await res.json();
  return data;
};

export const pathAtuacao = async (body: FormData, id: number) => {
  const res = await fetch("/api/atuacao/item?id=" + id, {
    method: "PATCH",
    body,
  });
  const data: atuacaoContent | null = await res.json();
  return data;
};

export const getDiretrizList = async (atuacao: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_DIRETRIZ_END_POINT + "?atuacao=" + atuacao,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: diretrizList = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getDiretrizItem = async (id: number) => {
  // const res = await fetch("/api/atuacao/diretriz/item?id=" + id, {
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  // });
  // const data: diretrizContent | null = await res.json();

  // if (process.env.NODE_ENV == "development" && data) {
  //   data.imagem = data.imagem.replace("http://api", "http://localhost");
  // }
  // return data;
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_DIRETRIZ_END_POINT + id,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: diretrizContent | null = await res.json();
    if (process.env.NODE_ENV == "development" && data) {
      data.imagem = data.imagem.replace("http://api", "http://localhost");
    }
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const pathDiretriz = async (body: FormData, id: number) => {
  const res = await fetch("/api/atuacao/diretriz/item?id=" + id, {
    method: "PATCH",
    body,
  });
  const data: diretrizContent | null = await res.json();
  return data;
};

export const postDiretriz = async (body: FormData) => {
  const res = await fetch("/api/atuacao/diretriz", {
    method: "POST",
    body,
  });
  const data: diretrizContent | null = await res.json();
  return data;
};

export const deleteDiretriz = async (id: number) => {
  const res = await fetch("/api/atuacao/diretriz/item?id=" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: resDelete | null = await res.json();
  return data;
};

export const getCategoriaList = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }

  try {
    const res = await fetch(process.env.API_HOST + LIST_CATEGORIA_END_POINT, {
      headers: {
        "Content-Type": "application/json",
        Authorization: "Token " + session.user.access_token,
      },
      cache: "no-store",
    });
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: categoriesListReq | null = await res.json();

    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getHiddenSubCategoriaList = async () => {
  const res = await fetch("/api/categoria_oculta/subcategoria_oculta", {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: hiddenCategoriaListReq[] | null = await res.json();
  return data;
};

export const postCategoria = async (body: FormData) => {
  const res = await fetch("/api/categoria", {
    method: "POST",
    body,
  });
  const data: categoriaListReq | null = await res.json();
  return data;
};

export const getCategoriaItem = async (id: number) => {
  const res = await fetch("/api/categoria/item?id=" + id, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: categoriaContent | null = await res.json();
  if (process.env.NODE_ENV == "development" && data) {
    data.icone = data.icone.replace("http://api", "http://localhost");
  }
  return data;
};

export const getHiddenCategoriaItem = async (id: number) => {
  const res = await fetch("/api/categoria_oculta/item?id=" + id, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: hiddenCategoriaContent | null = await res.json();
  return data;
};

export const getHiddenSubcategoriaItem = async (id: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_HIDDEN_SUBCATEGORIA_END_POINT + id,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: hiddenSubcategoriaItem = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const patchCategoria = async (body: FormData, id: number) => {
  const res = await fetch("/api/categoria/item?id=" + id, {
    method: "PATCH",
    body,
  });
  const data: categoriaContent | null = await res.json();
  return data;
};

export const patchHiddenCategoria = async (body: FormData, id: number) => {
  const res = await fetch("/api/categoria_oculta/item?id=" + id, {
    method: "PATCH",
    body,
  });
  const data: hiddenCategoriaContent | null = await res.json();
  return data;
};

export const patchHiddenSubcategoria = async (body: FormData, id: number) => {
  const res = await fetch(
    "/api/categoria_oculta/subcategoria_oculta/item?id=" + id,
    {
      method: "PATCH",
      body,
    }
  );
  const data: hiddenSubcategoriaContent | null = await res.json();
  return data;
};

export const deleteCategoriaItem = async (id: number) => {
  const res = await fetch("/api/categoria/item?id=" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: resDelete | null = await res.json();
  return data;
};

export const hiddenDeleteCategoriaItem = async (id: number) => {
  const res = await fetch("/api/categoria_oculta/item?id=" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: resDelete | null = await res.json();
  return data;
};

export const hiddenDeleteSubcategoriaItem = async (id: number) => {
  const res = await fetch(
    "/api/categoria_oculta/subcategoria_oculta/item?id=" + id,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const data: resDelete | null = await res.json();
  return data;
};

export const getHiddenSubcategoriaListClient = async (subcategoria: number) => {
  const res = await fetch(
    "/api/categoria_oculta/subcategoria_oculta?hidden_categoria=" +
      subcategoria,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const data: hiddenSubcategoriaListReq | null = await res.json();
  return data;
};

export const getHiddenSubcategoriaList = async (subcategoria: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST +
        LIST_HIDDEN_SUBCATEGORIA_END_POINT +
        "?hidden_categoria=" +
        subcategoria,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: hiddenSubcategoriaListReq = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getHiddenArtigoList = async (subcategoria: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST +
        HIDDEN_ARTIGO_END_POINT +
        "?hidden_subcategoria=" +
        subcategoria,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: hiddenArticleList = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getArtigoList = async (categoria: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + ARTIGO_END_POINT + "?categoria=" + categoria,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: articleListCard | null = await res.json();
    return data;
  } catch (e) {
    return null;
  }
};

export const getArtigoItem = async (id: number) => {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(process.env.API_HOST + ARTIGO_END_POINT + id, {
      headers: {
        "Content-Type": "application/json",
        Authorization: "Token " + session.user.access_token,
      },
      cache: "no-store",
    });
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const getHiddenArtigoItem = async (id: number) => {
  // const res = await fetch(
  //   "/api/categoria_oculta/subcategoria_oculta/artigo_oculto/item?id=" + id,
  //   {
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   }
  // );
  // const data: hiddenArtigoContent | null = await res.json();

  // if (process.env.NODE_ENV == "development" && data) {
  //   data.imagem = data.imagem.replace("http://api", "http://localhost");
  // }
  // return data;

  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + HIDDEN_ARTIGO_END_POINT + id,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    const data: hiddenArtigoContent = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
};

export const patchArtigo = async (body: FormData, id: number) => {
  const res = await fetch("/api/categoria/artigo/item?id=" + id, {
    method: "PATCH",
    body,
  });
  const data: artigoContent | null = await res.json();
  return data;
};

export const patchHiddenArtigo = async (body: FormData, id: number) => {
  const res = await fetch(
    "/api/categoria_oculta/subcategoria_oculta/artigo_oculto/item?id=" + id,
    {
      method: "PATCH",
      body,
    }
  );
  const data: hiddenArtigoContent | null = await res.json();
  return data;
};

export const postArtigo = async (body: FormData) => {
  const res = await fetch("/api/categoria/artigo", {
    method: "POST",
    body,
  });
  const data: artigoContent | null = await res.json();
  return data;
};

export const postHiddenArtigo = async (body: FormData) => {
  const res = await fetch(
    "/api/categoria_oculta/subcategoria_oculta/artigo_oculto",
    {
      method: "POST",
      body,
    }
  );
  const data: hiddenArtigoContent | null = await res.json();
  return data;
};

export const deleteArtigo = async (id: number) => {
  const res = await fetch("/api/categoria/artigo/item?id=" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data: resDelete | null = await res.json();
  return data;
};

export const deleteHiddenArtigo = async (id: number) => {
  const res = await fetch(
    "/api/categoria_oculta/subcategoria_oculta/artigo_oculto/item?id=" + id,
    {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  const data: resDelete | null = await res.json();
  return data;
};

export const postHiddenCategoria = async (body: FormData) => {
  const res = await fetch("/api/categoria_oculta", {
    method: "POST",
    body,
  });
  const data: hiddenCategoriaListReq | null = await res.json();
  return data;
};

export const postHiddenSubcategoria = async (body: FormData) => {
  const res = await fetch("/api/categoria_oculta/subcategoria_oculta", {
    method: "POST",
    body,
  });
  const data: hiddenSubcategoriaListReq | null = await res.json();
  return data;
};
