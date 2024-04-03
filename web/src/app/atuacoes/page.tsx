import React from "react";
import { getAtuacaoList } from "@/utilities/requests/layoutRequests";
import AtuacaoList from "./AtuacaoList";

const Page: React.FC = async () => {
  const data = await getAtuacaoList();

  if (!data) return <div />;
  return (
    <div className="flex justify-center">
      <AtuacaoList atuacaoList={data} />
    </div>
  );
};

export default Page;
