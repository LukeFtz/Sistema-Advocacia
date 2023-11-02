import React from "react";
import { atuacaoGeral } from "../../../utilities/types";
import Image from "next/image";
import atuacao from "public/svg/atuacao.svg";
import horizontalline from "public/svg/horizontalline.svg";

// import { Container } from './styles';

const AtuacaoList: React.FC<{ atuacaoList: atuacaoGeral[] }> = ({
  atuacaoList,
}) => {
  return (
    <div className="w-11/12 sm:w-3/5 flex justify-center flex-col">
      <div className="w-full flex flex-col sm:flex-row items-center mt-10">
        <div className="my-auto w-6/12 sm:w-4/12">
          <div className="my-auto">
            <Image src={atuacao} alt="Artigo icone" className="w-full" />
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
        {atuacaoList.map((item) => (
          <div
            key={item.id}
            className="shadow-card-options flex flex-col items-center sm:hover:scale-105 transition hover:cursor-pointer"
          >
            <div className="w-full h-24 sm:h-32 lg:h-40 xl:h-60 overflow-y-hidden">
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
              />
            </div>
            <h2 className="font-raleway font-bold text-center sm:text-lg mb-2 sm:mb-5">
              {item.nome}
            </h2>
            <div className="font-raleway border-b-2 mb-5 text-sm text-base border-custom-orange px-5">
              Veja Mais
            </div>
          </div>
        ))}
      </div>
      <div className="mx-auto w-10/12 my-5 sm:my-16">
        <Image src={horizontalline} alt="Artigo icone" className="w-full" />
      </div>
    </div>
  );
};

export default AtuacaoList;
