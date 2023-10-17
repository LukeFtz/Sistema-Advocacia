import React from "react";
import { getAtuacaoMainPage } from "../../../../utilities/requests/layoutRequests";
import { notFound } from "next/navigation";

const Atuacao: React.FC<{ params: { atuacao: string } }> = async ({
  params,
}) => {
  const data = await getAtuacaoMainPage(params.atuacao);
  if (!data) notFound();

  return <div>{data.atuacao.nome}</div>;
};

export default Atuacao;
