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
      <div className="invisible absolute sm:static sm:visible grid sm:grid-cols-2 gap-x-10 gap-y-10   mt-20">
        <div className="grid grid-cols-6 flex items-center">
          <Image
            src={valores}
            className="absolute w-blue-tags"
            alt="valores icone"
          />
          <div className=""></div>
          <div className="col-span-4 sm:col-span-5 me-0 mt-3 font-raleway z-10">
            Sempre estaremos pautados por nossas diretrizes de conduta que
            garantem a excelência do nosso serviço.
          </div>
        </div>

        <div className="grid grid-cols-6 flex items-center">
          <Image
            src={compromisso}
            className="absolute w-blue-tags"
            alt="compromisso icone"
          />
          <div></div>
          <div className="col-span-5 mt-6 font-raleway">
            Estamos empenhados em sua causa com todos os nossos esforços, nos
            comprometendo a trazer sempre que possível o melhor resultado.
          </div>
        </div>
        <div className="grid grid-cols-6 flex items-center mt-10">
          <Image
            src={clareza}
            className="absolute w-blue-tags"
            alt="clareza icone"
          />
          <div className=""></div>
          <div className="col-span-5 me-0 mt-3 font-raleway z-10">
            A fim de incluir o cliente em sua demanda buscamos sempre transmitir
            todas as informações pertinentes ao caso, o fazendo de maneira clara
            e simples a fim de facilitarmos a compreensão.
          </div>
        </div>

        <div className="grid grid-cols-6 flex items-center mt-10">
          <Image
            src={respeito}
            className="absolute w-blue-tags"
            alt="respeito icone"
          />
          <div></div>
          <div className="col-span-5 mt-6 font-raleway">
            Prezamos pelo respeito aos valores e pretensões de nossos clientes,
            buscando sempre o alinhamento de nossa atuação com as intenções de
            nossos jurisdicionados.
          </div>
        </div>
      </div>

      <div className="invisible absolute sm:static sm:visible w-1/2 grid grid-cols-6 mx-auto items-center mt-10">
        <Image
          src={comunicacao}
          className="absolute w-blue-tags"
          alt="comunicação icone"
        />
        <div></div>
        <div className="col-span-5 mt-6 font-raleway">
          Para que nada fique para trás e possamos seguir na busca pelos anseios
          de nossos clientes, a comunicação é primordial, por isso mantemos
          todos os nossos canais abertos a fim de incentivarmos o dialogo e o
          saneamento de dúvidas.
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
