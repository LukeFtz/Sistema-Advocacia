"use client";
import { getAtuacaoList } from "@/utilities/functions/requests";
import { atuacaoListReq } from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CreateAtuacao = dynamic(() => import("./CreateAtuacao"));

const PageContent: React.FC<{ data: atuacaoListReq[] | null }> = ({ data }) => {
  const [atuacaoSelected, setAtuacaoSelected] = useState<atuacaoListReq | null>(
    null
  );

  const selectItem = (item: atuacaoListReq) => {
    setAtuacaoSelected(item);
  };

  // const getAtuacaoData = async () => {
  //   const auxData = await getAtuacaoList();
  // };

  // useEffect(() => {
  //   getAtuacaoData();
  // }, []);

  return (
    <div className="w-full">
      <div className="fixed w-screen h-screen top-0 left-0 z-10">
        <CreateAtuacao />
      </div>
      <div>
        <div className="w-full flex justify-between items-center">
          <h2 className="text-3xl font-noto_sans">Área de Atuação</h2>
          <div className="flex gap-x-3 items-center">
            <p className="font-noto_sans">Adicionar nova Área de Atuação</p>
            <div
              className="px-6 py-1 hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
            >
              +
            </div>
          </div>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl mt-3 grid grid-cols-3 gap-1">
          {data &&
            data.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  atuacaoSelected?.id === item.id
                    ? "font-noto_sans py-2 h-full bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                    : "font-noto_sans py-2 h-full hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                }
              >
                {item.nome}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default PageContent;
