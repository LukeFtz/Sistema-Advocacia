import { diretrizAtuacaoPage, diretrizAtuacaoPageClient } from "./../types";

export const returnDiretrizCursor = (data: diretrizAtuacaoPage[]) => {
  const prevData = data;
  let updatedData = [] as diretrizAtuacaoPageClient[];
  prevData.map((item) => {
    const aux: diretrizAtuacaoPageClient = {
      id: item.id,
      nome: item.nome,
      descricao: item.descricao,
      hover: false,
    };
    updatedData.push(aux);
  });
  return updatedData;
};
