"use client";

import React, { useState } from "react";
import { atuacaoFrontPage, atuacaoGeralClient } from "../../utilities/types";
import Image from "next/image";
import Link from "next/link";
import { returnAtuacaoCursor } from "../../utilities/functions/client";

const Atuacoes: React.FC<{ data: atuacaoFrontPage }> = ({ data }) => {
  const auxData = returnAtuacaoCursor(data.atuacao);
  const [layoutData, setLayoutData] = useState<atuacaoGeralClient[]>(auxData);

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
    <div className="flex flex-col justify-center w-full sm:w-3/4 xl:w-3/5 mt-20 mx-auto">
      <div className="w-full grid grid-cols-4 items-center">
        <div className="col-span-4 flex justify-center sm:justify-start sm:col-span-2">
          <p className="font-cinzel text-3xl sm:text-2xl xl:text-3xl">
            Áreas de Atuações
          </p>
        </div>
        <div className="col-span-4 sm:col-span-2">
          <p
            className="font-playfair text-center sm:text-start text-custom-orange 
            text-lg sm:text-sm lg:text-base xl:text-lg"
          >
            Um dos melhores escritórios de advocacia do Brasil, mais de 500
            clientes satisfeitos!
          </p>
        </div>
      </div>
      <div className="w-11/12 sm:w-full mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-3 xl:gap-10 mt-20">
        {layoutData.map((item, index) => (
          <Link
            href={"/atuacoes/" + encodeURIComponent(item.nome)}
            key={item.id}
            className="shadow-card text-center rounded-lg p-5 hover:scale-105 transition-all flex flex-col justify-between"
            onMouseEnter={() => addingHover(index)}
            onMouseLeave={() => removingHover(index)}
          >
            <div>
              <div className="mt-5 sm:mt-0 xl:mt-5 flex justify-center">
                <img
                  src={process.env.NEXT_PUBLIC_API_HOST_CLIENT + item.icone} //Check Host Side
                  alt={item.nome}
                  width={100}
                  height={100}
                  sizes="100%"
                  style={{
                    width: "40%",
                    height: "auto",
                  }}
                />
                {/* <Image
                  src={process.env.API_HOST_CLIENT + item.icone} //Check Host Side
                  alt={item.nome}
                  width={100}
                  height={100}
                  sizes="100%"
                  style={{
                    width: "40%",
                    height: "auto",
                  }}
                  unoptimized
                /> */}
              </div>
              <h2
                className={
                  item.hover
                    ? "font-raleway text-custom-orange text-xl sm:text-sm lg:text-base xl:text-xl font-bold transition-colors"
                    : "font-raleway text-xl sm:text-sm lg:text-base xl:text-xl font-bold transition-colors"
                }
              >
                {item.nome}
              </h2>
            </div>
            <div
              className={
                item.hover
                  ? "w-full sm:w-3/4 mx-auto font-playfair mt-5 sm:mt-3 xl:mt-5 sm:text-xs lg:text-base underline underline-offset-4 decoration-custom-orange text-custom-orange "
                  : "w-full sm:w-3/4 mx-auto font-playfair mt-5 sm:mt-3 xl:mt-5 sm:text-xs lg:text-base  text-black transition-colors"
              }
            >
              Veja mais
            </div>
          </Link>
        ))}
      </div>
      <Link href={"/atuacoes"} className="m-10 mx-auto">
        <div
          className="flex flex-row items-center shadow-card_btn 
          w-fit py-2 xl:py-5 px-5 xl:px-10 font-playfair rounded-lg text-xl xl:text-3xl text-custom-orange hover:scale-105 transition-all"
        >
          +{data.count} áreas
          <div className="ms-3 w-7">
            <svg
              //   width="35"
              //   height="29"
              viewBox="0 0 35 29"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.2793 25.8749L15.1783 14.147L3.2793 2.41907M19.938 25.8749L31.837 14.147L19.938 2.41907"
                stroke="#8E641A"
                stroke-width="4.58333"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Atuacoes;
