"use client";
import { getAtuacaoList } from "@/utilities/functions/requests";
import { atuacaoListReq } from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AtuacaoContent = dynamic(() => import("./AtuacaoContent"));

const PageContent: React.FC = () => {
  const [atuacaoData, setAtuacaoData] = useState<atuacaoListReq[] | null>(null);

  const getAtuacaoData = async () => {
    const auxData = await getAtuacaoList();
    console.log(auxData);
    setAtuacaoData(auxData);
  };

  useEffect(() => {
    getAtuacaoData();
  }, []);

  return (
    <div className="w-full">
      <div className="w-9/12 mx-auto mt-16">
        <AtuacaoContent data={atuacaoData} />
      </div>
    </div>
  );
};

export default PageContent;
