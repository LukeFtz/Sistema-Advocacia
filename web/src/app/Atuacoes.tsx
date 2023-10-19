import React from "react";
import { atuacaoFrontPage } from "../../utilities/types";
import Image from "next/image";
import Link from "next/link";

// import { Container } from './styles';

const Atuacoes: React.FC<{ data: atuacaoFrontPage }> = ({ data }) => {
  return (
    <div className="flex flex-col justify-center  w-full sm:w-3/5 mt-20 mx-auto">
      <div className="w-full grid grid-cols-4 items-center">
        <div className="col-span-4 flex justify-center sm:justify-start sm sm:col-span-2">
          <p className="font-cinzel text-3xl">Áreas de Atuações</p>
        </div>
        {/* <div>&ensp;</div> */}
        {/* <div>&ensp;</div> */}
        <div className="col-span-4 sm:col-span-2">
          <p className="font-playfair text-center sm:text-start text-custom-orange text-lg">
            Um dos melhores escritórios de advocacia do Brasil, mais de 500
            clientes satisfeitos!
          </p>
        </div>
      </div>
      <div className="w-11/12 sm:w-full mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-10 mt-20">
        {data.atuacao.map((item) => (
          <Link
            href={"#"}
            key={item.id}
            className="shadow-card text-center rounded-lg p-5 hover:scale-105 transition-all"
          >
            <div className="mt-5 flex justify-center">
              <Image
                src={process.env.API_HOST_CLIENT + item.icone} //Check Host Side
                alt={item.nome}
                width={100}
                height={100}
                sizes="100%"
                style={{
                  width: "40%",
                  height: "auto",
                }}
              />
            </div>
            <h2 className="font-raleway text-xl font-bold">{item.nome}</h2>
            <div className="font-playfair mt-5 underline underline-offset-8 decoration-2 decoration-custom-orange mb-5 ">
              Veja mais
            </div>
          </Link>
        ))}
      </div>
      <Link href={"#"} className="m-10 mx-auto">
        <div className="flex flex-row items-center shadow-card_btn w-fit py-5 px-10 font-playfair rounded-lg text-3xl text-custom-orange hover:scale-105 transition-all">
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
