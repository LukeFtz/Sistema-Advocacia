import Image from "next/image";
import React from "react";
import valores from "public/svg/valores/valores.svg";
import valoresmobile from "public/svg/valores/valoresmobile.svg";
import compromisso from "public/svg/valores/compromisso.svg";
import compromissomobile from "public/svg/valores/compromissomobile.svg";
import clareza from "public/svg/valores/clareza.svg";
import clarezamobile from "public/svg/valores/clarezamobile.svg";
import respeito from "public/svg/valores/respeito.svg";
import respeitomobile from "public/svg/valores/respeitomobile.svg";
import comunicacao from "public/svg/valores/comunicacao.svg";

const Valores: React.FC = () => {
  return (
    <div className="w-11/12 sm:w-9/12 mx-auto">
      <div
        className="invisible absolute sm:relative sm:visible grid 
        sm:grid-cols-2 gap-x-10 gap-y-5 mt-20 sm:mt-5 xl:mt-20"
      >
        <div className="flex items-start">
          <div className="basis-1/6 h-full bg-invert rounded-xl">
            <div className="absolute font-cinzel font-semibold text-lg ms-3 mt-2">
              Valores
            </div>
            <div className="backdrop-invert h-full w-full rounded-xl"></div>
          </div>
          <div className="basis-10/12 ms-3 mt-10 mb-3 font-raleway text-base sm:text-xs xl:text-base">
            Sempre estaremos pautados por nossas diretrizes de conduta que
            garantem a excelência do nosso serviço.
          </div>
        </div>

        <div className="flex items-start">
          <div className="basis-1/6 h-full bg-invert rounded-xl">
            <div className="absolute font-cinzel font-semibold text-lg ms-3 mt-2">
              Compromisso
            </div>
            <div className="backdrop-invert h-full w-full rounded-xl"></div>
          </div>
          <div className="basis-10/12 ms-3 mt-10 mb-3 font-raleway text-base sm:text-xs xl:text-base">
            Estamos empenhados em sua causa com todos os nossos esforços, nos
            comprometendo a trazer sempre que possível o melhor resultado.
          </div>
        </div>

        <div className="flex items-start">
          <div className="basis-1/6 h-full bg-invert rounded-xl">
            <div className="absolute font-cinzel font-semibold text-lg ms-3 mt-2">
              Clareza
            </div>
            <div className="backdrop-invert h-full w-full rounded-xl"></div>
          </div>
          <div className="basis-10/12 ms-3 mt-10 mb-3 font-raleway text-base sm:text-xs xl:text-base">
            A fim de incluir o cliente em sua demanda buscamos sempre transmitir
            todas as informações pertinentes ao caso, o fazendo de maneira clara
            e simples a fim de facilitarmos a compreensão.
          </div>
        </div>

        <div className="flex items-start">
          <div className="basis-1/6 h-full bg-invert rounded-xl">
            <div className="absolute font-cinzel font-semibold text-lg ms-3 mt-2">
              Respeito
            </div>
            <div className="backdrop-invert h-full w-full rounded-xl"></div>
          </div>
          <div className="basis-10/12 ms-3 mt-10 mb-3 font-raleway text-base sm:text-xs xl:text-base">
            Prezamos pelo respeito aos valores e pretensões de nossos clientes,
            buscando sempre o alinhamento de nossa atuação com as intenções de
            nossos jurisdicionados.
          </div>
        </div>

        <div className="col-span-2 w-1/2 mx-auto flex items-start">
          <div className="basis-1/6 h-full bg-invert rounded-xl">
            <div className="absolute font-cinzel font-semibold text-lg ms-3 mt-2">
              Comunicação
            </div>
            <div className="backdrop-invert h-full w-full rounded-xl"></div>
          </div>
          <div className="basis-10/12 ms-3 mt-10 mb-3 font-raleway text-base sm:text-xs xl:text-base">
            Para que nada fique para trás e possamos seguir na busca pelos
            anseios de nossos clientes, a comunicação é primordial, por isso
            mantemos todos os nossos canais abertos a fim de incentivarmos o
            dialogo e o saneamento de dúvidas.
          </div>
        </div>
      </div>

      {/* MOBILE */}

      <div className="visible sm:hidden  flex flex-col gap-y-10 mt-20">
        <div className="grid grid-cols-9 flex items-center">
          <Image
            src={valoresmobile}
            className="absolute w-1/2 mt-negative-large"
            alt="valores icone"
          />
          <div className="col-span-2"></div>
          <div className="col-span-7 mt-3 font-raleway z-10">
            Sempre estaremos pautados por nossas diretrizes de conduta que
            garantem a excelência do nosso serviço.
          </div>
        </div>

        <div className="grid grid-cols-9 flex items-center mt-10">
          <div className="col-span-7 mt-3 font-raleway z-10 text-end">
            A fim de incluir o cliente em sua demanda buscamos sempre transmitir
            todas as informações pertinentes ao caso, o fazendo de maneira clara
            e simples a fim de facilitarmos a compreensão.
          </div>
          <Image
            src={clarezamobile}
            className="absolute right-5 w-1/2 mt-negative-large"
            alt="clareza icone"
          />
          <div className="col-span-2"></div>
        </div>

        <div className="grid grid-cols-9 flex items-center mt-10">
          <Image
            src={compromissomobile}
            className="absolute w-1/2 mt-negative-large"
            alt="compromisso icone"
          />
          <div className="col-span-2"></div>
          <div className="col-span-7 mt-3 font-raleway z-10">
            Estamos empenhados em sua causa com todos os nossos esforços, nos
            comprometendo a trazer sempre que possível o melhor resultado.
          </div>
        </div>

        <div className="grid grid-cols-9 flex items-center mt-10">
          <div className="col-span-7 mt-3 font-raleway z-10 text-end">
            Prezamos pelo respeito aos valores e pretensões de nossos clientes,
            buscando sempre o alinhamento de nossa atuação com as intenções de
            nossos jurisdicionados.
          </div>
          <Image
            src={respeitomobile}
            className="absolute right-5 w-1/2 mt-negative-large"
            alt="respeito icone"
          />
          <div className="col-span-2"></div>
        </div>

        <div className="grid grid-cols-9 flex items-center mt-10">
          <Image
            src={comunicacao}
            className="absolute w-1/2 mt-negative-large"
            alt="comunicação icone"
          />
          <div className="col-span-2"></div>
          <div className="col-span-7 mt-3 font-raleway z-10">
            Para que nada fique para trás e possamos seguir na busca pelos
            anseios de nossos clientes, a comunicação é primordial, por isso
            mantemos todos os nossos canais abertos a fim de incentivarmos o
            dialogo e o saneamento de dúvidas.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Valores;
