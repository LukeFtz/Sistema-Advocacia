import { autacaoType } from "../types";

export const getAtuacoes = async () => {
  try {
    if (process.env.API_HOST && process.env.ATUACAO_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.ATUACAO_END_POINT
      );
      const json: autacaoType[] = await response.json();
      console.log(json);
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
