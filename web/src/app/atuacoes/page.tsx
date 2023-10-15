import React from "react";
import { getAtuacaoList } from "../../../utilities/requests/layoutRequests";
import AtuacaoList from "./AtuacaoList";

// import { Container } from './styles';

const Atuacoes: React.FC = async () => {
  const data = await getAtuacaoList();

  if (!data) return <div />;
  return (
    <div className="flex justify-center">
      <AtuacaoList atuacaoList={data} />
    </div>
  );
};

export default Atuacoes;
