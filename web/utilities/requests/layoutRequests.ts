import { autacaoType, frontpage } from "../types";

export const getAtuacoes = async () => {
  try {
    if (process.env.API_HOST && process.env.ATUACAO_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ATUACAO_END_POINT
      );
      const json: autacaoType[] = await response.json();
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
