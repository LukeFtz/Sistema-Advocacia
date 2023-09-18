import Image from "next/image";
import React from "react";
import valores from "public/svg/valores/valores.svg";
import compromisso from "public/svg/valores/compromisso.svg";
import clareza from "public/svg/valores/clareza.svg";
import respeito from "public/svg/valores/respeito.svg";
import comunicacao from "public/svg/valores/comunicacao.svg";

const Valores: React.FC = () => {
  return (
    <div className="w-9/12 mx-auto">
      <div className=" grid grid-cols-2 gap-x-10  mt-20">
        <div className="grid grid-cols-6 flex items-center">
          <Image
            src={valores}
            className="absolute w-blue-tags"
            alt="valores icone"
          />
          <div></div>
          <div className="col-span-5 mt-3 font-raleway">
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
          <div></div>
          <div className="col-span-5 mt-10 font-raleway">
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
      <div className="w-1/2 grid grid-cols-6 mx-auto items-center mt-10">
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
    </div>
  );
};

export default Valores;
