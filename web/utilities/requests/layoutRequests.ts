import {
  AtuacaoMainPage,
  atuacaoGeral,
  autacaoNavbar,
  frontpage,
} from "../types";

export const getAtuacoesNavbar = async () => {
  try {
    if (process.env.API_HOST && process.env.ATUACAO_NAVBAR_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ATUACAO_NAVBAR_END_POINT
      );
      const json: autacaoNavbar[] = await response.json();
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
        { cache: "no-cache" }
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
        { cache: "no-cache" }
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
        { cache: "no-cache" }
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
