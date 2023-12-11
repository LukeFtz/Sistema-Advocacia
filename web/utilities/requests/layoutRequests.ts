import {
  AtuacaoMainPage,
  atuacaoGeral,
  iconItems,
  frontpage,
  DiretrizMainPage,
  artigoGeneral,
  artigosCategoryPage,
} from "../types";

export const getAtuacoesNavbar = async () => {
  try {
    if (process.env.API_HOST && process.env.ATUACAO_NAVBAR_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ATUACAO_NAVBAR_END_POINT
      );
      const json: iconItems[] = await response.json();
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
    if (process.env.API_HOST && process.env.FRONTPAGE_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.FRONTPAGE_END_POINT,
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
    if (process.env.API_HOST && process.env.ATUACAO_LIST_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ATUACAO_LIST_END_POINT,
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
    if (process.env.API_HOST && process.env.ATUACAO_MAIN_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ATUACAO_MAIN_END_POINT + atuacao,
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
    if (process.env.API_HOST && process.env.DIRETRIZ_MAIN_END_POINT) {
      const response = await fetch(
        process.env.API_HOST +
          process.env.DIRETRIZ_MAIN_END_POINT +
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
    if (process.env.API_HOST && process.env.ARTIGOS_GENERAL_LIST_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ARTIGOS_GENERAL_LIST_END_POINT,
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
  page?: string
) => {
  try {
    // add on demand revalidate
    if (
      process.env.API_HOST &&
      process.env.ARTIGOS_BY_CATEGORY_END_POINT &&
      process.env.ARTIGOS_BY_CATEGORY_PARAMS
    ) {
      let url =
        process.env.API_HOST +
        process.env.ARTIGOS_BY_CATEGORY_END_POINT +
        category;
      if (page) {
        url += process.env.ARTIGOS_BY_CATEGORY_PARAMS + page;
      } else {
        url += process.env.ARTIGOS_BY_CATEGORY_PARAMS + 1;
      }
      const response = await fetch(
        url,
        { cache: "no-cache" } // Re check before production
      );
      const json: artigosCategoryPage = await response.json();
      console.log(json);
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
