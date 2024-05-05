"use client";
import React, { useState } from "react";
import {
  diretrizAtuacaoListComponent,
  diretrizAtuacaoPageClient,
} from "@/utilities/types";
import { returnDiretrizCursor } from "@/utilities/functions/client";
import Link from "next/link";

// import { Container } from './styles';

const ListDiretrizes: React.FC<diretrizAtuacaoListComponent> = ({
  data,
  atuacao,
}) => {
  const auxData = returnDiretrizCursor(data);
  const [layoutData, setLayoutData] =
    useState<diretrizAtuacaoPageClient[]>(auxData);

  const addingHover = (index: number) => {
    let auxData = [...layoutData];
    auxData.map((item) => {
      if (item.hover === true) {
        item.hover = false;
      }
    });
    auxData[index] = { ...auxData[index], hover: true };
    setLayoutData(auxData);
  };

  const removingHover = (index: number) => {
    let auxData = [...layoutData];
    auxData[index] = { ...auxData[index], hover: false };
    setLayoutData(auxData);
  };

  return (
    <div className="grid grid-flow-row grid-cols-2 gap-2 sm:gap-5">
      {layoutData.length !== 0 ? (
        layoutData.map((item, index) => (
          <Link
            href={
              "/atuacoes/" +
              encodeURIComponent(atuacao) +
              "/" +
              encodeURIComponent(item.nome)
            }
            key={item.id}
            className="shadow-card-options p-1 sm:p-2 flex justify-between flex-col
          sm:hover:scale-105 transition-transform"
            onMouseEnter={() => addingHover(index)}
            onMouseLeave={() => removingHover(index)}
          >
            <h3 className="text-custom-orange font-raleway font-bold text-center text-lg">
              {item.nome}
            </h3>
            <p className="text-center text-sm font-raleway">{item.descricao}</p>
            <div className="my-3 flex justify-center">
              <p
                className={
                  item.hover
                    ? "font-raleway underline underline-offset-4 decoration-custom-orange bg-custom-orange text-white "
                    : "font-raleway underline underline-offset-4 decoration-custom-orange bg-white text-black transition-colors"
                }
              >
                &emsp; Veja mais &emsp;
              </p>
            </div>
          </Link>
        ))
      ) : (
        <div className="text-2xl font-noto_sans_display text-center col-span-2 text-gray-400">
          Sem Opções no momento
        </div>
      )}
    </div>
  );
};

export default ListDiretrizes;
