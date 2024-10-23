import {
  ARTIGOS_BY_CATEGORY_END_POINT,
  ARTIGOS_BY_CATEGORY_PARAMS,
  ARTIGOS_GENERAL_LIST_END_POINT,
  ARTIGOS_MAIN_PAGE_END_POINT,
  ATUACAO_LIST_END_POINT,
  ATUACAO_MAIN_END_POINT,
  ATUACAO_SUMMARY,
  DIRETRIZ_MAIN_END_POINT,
  FRONTPAGE_END_POINT,
  HIDDEN_ARTIGOS_MAIN_PAGE_END_POINT,
  INFORMATION_CATEGORY_END_POINT,
  NAVBAR_END_POINT,
  SITEMAP_END_POINT,
} from "../constants";
import {
  AtuacaoMainPage,
  atuacaoGeral,
  frontpage,
  DiretrizMainPage,
  artigoGeneral,
  artigosCategoryPage,
  articlePage,
  navbarType,
  atuacaoFrontPage,
  sitemapType,
  ratingRes,
  ratingReq,
  ratingData,
  ipRes,
  hiddenContentSubCategoryItems,
  hiddenArticlePage,
} from "../types";

export const getNavbarData = async () => {
  try {
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + NAVBAR_END_POINT,
        { cache: "no-cache" } // Re check before production
      );
      const json: navbarType = await response.json();
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getSitemapData = async () => {
  try {
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + SITEMAP_END_POINT,
        { cache: "no-cache" } // Re check before production
      );
      const json: sitemapType = await response.json();
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getFrontPage = async () => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + FRONTPAGE_END_POINT,
        { cache: "no-cache" } // Re check before production
      );
      const json: frontpage = await response.json();
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getAtuacaoList = async () => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + ATUACAO_LIST_END_POINT,
        { cache: "no-cache" } // Re check before production
      );
      const json: atuacaoGeral[] = await response.json();
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getAtuacaoMainPage = async (atuacao: string) => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + ATUACAO_MAIN_END_POINT + atuacao,
        { cache: "no-cache" } // Re check before production
      );
      const json: AtuacaoMainPage = await response.json();
      if (json.detail) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getDiretrizMainPage = async (
  atuacao: string,
  diretriz: string
) => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST +
          DIRETRIZ_MAIN_END_POINT +
          atuacao +
          "/" +
          diretriz,
        { cache: "no-cache" } // Re check before production
      );
      const json: DiretrizMainPage = await response.json();
      if (json.detail) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getArtigosGeneralList = async () => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + ARTIGOS_GENERAL_LIST_END_POINT,
        { cache: "no-cache" } // Re check before production
      );
      const json: artigoGeneral[] = await response.json();
      if (!json) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getArtigosCategoryList = async (
  category: string,
  page: string
) => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      let url = process.env.API_HOST + ARTIGOS_BY_CATEGORY_END_POINT + category;
      url += ARTIGOS_BY_CATEGORY_PARAMS + page;

      const response = await fetch(
        url,
        { cache: "no-cache" } // Re check before production
      );
      const json: artigosCategoryPage = await response.json();

      if (!json) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getArticlesMainPage = async (article: string) => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + ARTIGOS_MAIN_PAGE_END_POINT + article,
        { cache: "no-cache" } // Re check before production
      );
      const json: articlePage = await response.json();
      if (!json) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getHiddenArticlesMainPage = async (
  categoria: string,
  subcategoria: string,
  artigo: string
) => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST +
          HIDDEN_ARTIGOS_MAIN_PAGE_END_POINT +
          categoria +
          "/" +
          subcategoria +
          "/" +
          artigo,
        { cache: "no-cache" } // Re check before production
      );
      const json: hiddenArticlePage = await response.json();
      if (!json) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getInformationCategoryPage = async (category: string) => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + INFORMATION_CATEGORY_END_POINT + category,
        { cache: "no-cache" } // Re check before production
      );
      const json: hiddenContentSubCategoryItems = await response.json();
      if (!json) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const postArticlesRating = async (rating: ratingData) => {
  if (process.env.NEXT_PUBLIC_CLIENT_HOST) {
    const response = await fetch(
      process.env.NEXT_PUBLIC_CLIENT_HOST && "/api/article/rating",
      {
        cache: "no-cache",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rating),
        method: "POST",
      }
    );
    const json = await response.json();
    return json;
  } else {
    console.log("No Server Defined");
    return null;
  }
};

// export const postArticlesRating = async (rating: ratingReq) => {
//   if (process.env.API_HOST && process.env.RATING_END_POINT) {
//     const response = await fetch(
//       process.env.API_HOST + process.env.RATING_END_POINT,
//       {
//         cache: "no-cache",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(rating),
//         method: "POST",
//       }
//     );
//     const resData = await response.json();
//     return resData;
//   }
//   return null;
// };

export const getAtuacaoSummary = async () => {
  try {
    // add on demand revalidate
    if (process.env.API_HOST) {
      const response = await fetch(
        process.env.API_HOST + ATUACAO_SUMMARY,
        { cache: "no-cache" } // Re check before production
      );
      const json: atuacaoFrontPage = await response.json();
      if (!json) return null;
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};
