import React from "react";
import { atuacaoFrontPage, iconItems } from "@/utilities/types";
import { data } from "autoprefixer";
import Image from "next/image";
import Link from "next/link";

const ListAtuacoes: React.FC<{ data: atuacaoFrontPage }> = ({ data }) => {
  return (
    <div className="mb-10 flex flex-col items-center">
      <p className="text-center text-2xl font-raleway mb-5 text-white">
        Nossas áreas de atuação são as seguintes
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {data.atuacao.map((item, index) => {
          if (index <= 8) {
            return (
              <Link
                href={"/atuacoes/" + item.nome}
                key={item.id}
                className="flex justify-start flex-col 
                 sm:hover:bg-custom-orange py-3 px-2  sm:hover:text-white transition-colors
                 "
              >
                <div className="flex justify-center">
                  {process.env.API_HOST_CLIENT && (
                    <Image
                      src={process.env.API_HOST_CLIENT + item.icone} //Check Host Side
                      alt={"Icone " + item.nome}
                      width={100}
                      height={100}
                      sizes="100%"
                      style={{
                        width: "30%",
                        height: "auto",
                      }}
                      unoptimized
                    />
                  )}
                </div>
                <p className="text-center text-white">{item.nome}</p>
              </Link>
            );
          }
        })}
      </div>
      <Link href={"/atuacoes"} className="m-5 mx-auto">
        <div
          className="flex flex-row items-center bg-custom-orange shadow-card_btn w-fit py-2 px-5 font-playfair 
        rounded-lg text-xl text-white hover:scale-105 transition-all"
        >
          Veja Mais +{data.count}
          <div className="ms-3 w-4">
            <svg
              viewBox="0 0 35 29"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.2793 25.8749L15.1783 14.147L3.2793 2.41907M19.938 25.8749L31.837 14.147L19.938 2.41907"
                stroke="#ffffff"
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

export default ListAtuacoes;
