import React from "react";
import { atuacaoPageList } from "../../../../utilities/types";
import { data } from "autoprefixer";
import Image from "next/image";
import Link from "next/link";

// import { Container } from './styles';

const ListAtuacoes: React.FC<{ data: atuacaoPageList[] }> = ({ data }) => {
  return (
    <div className="mb-10 flex flex-col items-center">
      <p className="text-center text-2xl font-raleway mb-5">
        Veja outras Áreas
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {data.map((item, index) => {
          if (index <= 8) {
            return (
              <div
                key={item.id}
                className="flex justify-start flex-col 
                 sm:hover:bg-custom-orange py-3 px-2  sm:hover:text-white transition-colors
                 sm:hover:cursor-pointer"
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
                    />
                  )}
                </div>
                <p className="text-center">{item.nome}</p>
              </div>
            );
          }
        })}
      </div>
      <Link href={"#"} className="m-5 mx-auto">
        <div
          className="flex flex-row items-center shadow-card_btn w-fit py-2 px-5 font-playfair 
        rounded-lg text-xl text-custom-orange hover:scale-105 transition-all"
        >
          Veja Mais
          <div className="ms-3 w-4">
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

export default ListAtuacoes;
