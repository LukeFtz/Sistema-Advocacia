"use client";
import React, { useState } from "react";
import { atuacaoGeral, atuacaoGeralClient } from "@/utilities/types";
import Image from "next/image";
import atuacao from "public/svg/atuacao.svg";
import horizontalline from "public/svg/horizontalline.svg";
import { returnAtuacaoCursor } from "@/utilities/functions/client";
import Link from "next/link";

const AtuacaoList: React.FC<{ atuacaoList: atuacaoGeral[] }> = ({
  atuacaoList,
}) => {
  const auxData = returnAtuacaoCursor(atuacaoList);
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
    <div className="w-11/12 sm:w-3/5 flex justify-center flex-col">
      <div className="w-full flex flex-col sm:flex-row items-center mt-10">
        <div className="my-auto w-6/12 sm:w-4/12">
          <div className="my-auto">
            <Image
              src={atuacao}
              alt="Artigo icone"
              className="w-full"
              priority
            />
          </div>
        </div>
        <div className="basis-3/4 text-center sm:ms-5">
          <h1 className="font-raleway text-4xl sm:text-2xl lg:text-3xl xl:text-4xl">
            Áreas Atuações
          </h1>
          <p className="font-raleway mt-5 sm:text-sm xl:text-base">
            Dedicamos esta seção para explicar melhor o que fazemos, Selecione
            uma de nossas atuações para enteder melhor sobre ela.
          </p>
        </div>
      </div>
      <div className="mx-auto w-10/12 my-5 sm:my-16">
        <Image src={horizontalline} alt="Artigo icone" className="w-full" />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-5">
        {layoutData.length > 0 &&
          layoutData.map((item, index) => {
            if (item.nome !== "Geral") {
              return (
                <Link
                  href={"/atuacoes/" + item.nome}
                  key={item.id}
                  className="shadow-card-options flex flex-col items-center sm:hover:scale-105 transition"
                  onMouseEnter={() => addingHover(index)}
                  onMouseLeave={() => removingHover(index)}
                >
                  <div className="w-full h-24 sm:h-32 lg:h-40 xl:h-60 overflow-y-hidden">
                    {process.env.NODE_ENV == "development" ? (
                      <Image
                        src={item.imagem.replace(
                          "http://api",
                          "http://localhost"
                        )}
                        alt={"imagem " + item.nome}
                        width={503}
                        height={335}
                        sizes="100vh"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        unoptimized
                      />
                    ) : (
                      <Image
                        src={item.imagem}
                        alt={"imagem " + item.nome}
                        width={503}
                        height={335}
                        sizes="100vh"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        unoptimized
                      />
                    )}
                  </div>
                  <h2 className="font-raleway font-bold text-center sm:text-lg mb-2 sm:mb-5">
                    {item.nome}
                  </h2>
                  <div
                    className={
                      item.hover
                        ? "w-full py-3 text-center mx-auto font-playfair mt-5 sm:mt-3 xl:mt-5 sm:text-xs lg:text-base underline underline-offset-4 decoration-custom-orange bg-custom-orange text-white "
                        : "w-full py-3 text-center mx-auto font-playfair mt-5 sm:mt-3 xl:mt-5 sm:text-xs lg:text-base underline underline-offset-4 decoration-custom-orange bg-white text-black transition-colors"
                    }
                  >
                    Veja mais
                  </div>
                </Link>
              );
            } else {
              return <div key={item.id} />;
            }
          })}
      </div>
      <div className="mx-auto w-10/12 my-5 sm:my-16">
        <Image src={horizontalline} alt="Artigo icone" className="w-full" />
      </div>
    </div>
  );
};

export default AtuacaoList;
