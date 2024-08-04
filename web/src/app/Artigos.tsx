import React from "react";
import artigos from "public/svg/artigos.svg";
import Image from "next/image";
import { artigosFrontPage } from "../../utilities/types";
import Link from "next/link";

const Artigos: React.FC<{ data: artigosFrontPage[] }> = ({ data }) => {
  return (
    <div className="w-full mt-20 sm:mt-10">
      <div className="mb-negative sm:mb-negative xl:mb-negative-large p-1 ml-10 sm:ml-36 xl:ml-56">
        <div className="absolute invisible sm:relative sm:visible">
          <Image
            src={artigos}
            alt="artigos icone"
            sizes="100%"
            style={{
              width: "10%",
              height: "auto",
            }}
          />
        </div>
        <div className="visible sm:hidden">
          <Image
            src={artigos}
            alt="artigos icone"
            sizes="100%"
            style={{
              width: "30%",
              height: "auto",
            }}
          />
        </div>
      </div>
      <div className=" bg-custom-blue pt-32 sm:pt-20 xl:pt-32 pb-5 flex justify-center flex-col mb-10">
        <div
          className="w-11/12 snap-x snap-proximity overflow-x-scroll sm:overflow-x-visible sm:w-3/4 xl:w-4/6 flex flex-row
         sm:flex-none sm:grid sm:grid-cols-3 gap-x-5 mx-auto"
        >
          {data.map((item) => (
            <Link
              href={
                "/artigos/" +
                encodeURIComponent(item.categoria) +
                "/artigo/" +
                encodeURIComponent(item.titulo)
              }
              key={item.id}
              className="bg-white flex flex-col sm:hover:scale-105 transition-all snap-always snap-mandator snap-center justify-between"
            >
              <div className="invisible absolute xl:visible xl:relative h-48 overflow-y-hidden sm:w-full">
                <Image
                  // src={process.env.API_HOST + item.imagem}
                  src={process.env.API_HOST_CLIENT + item.imagem}
                  alt={item.titulo}
                  width={315}
                  height={210}
                  sizes="100%"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <div className="h-36 sm:h-28 lg:h-36 xl:hidden overflow-y-hidden w-mobile-articles sm:w-full">
                <Image
                  // src={process.env.API_HOST + item.imagem}
                  src={process.env.API_HOST_CLIENT + item.imagem}
                  alt={item.titulo}
                  width={315}
                  height={210}
                  sizes="100%"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <h3 className="text-center font-raleway font-semibold text-lg sm:text-sm lg:text-base xl:text-lg my-3">
                {item.titulo}
              </h3>
              <button
                className="w-full text-center p-3 xl:p-5 bg-custom-orange-btn hover:bg-custom-orange
                    font-raleway text-lg sm:text-base lg:text-lg xl:text-xl text-white transition-colors"
              >
                Confira
              </button>
            </Link>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row justify-center mt-20 sm:mt-10 xl:mt-20 items-center gap-x-10">
          <p className="font-playfair text-white text-lg mb-5 sm:mb-0">
            Conheça mais sobre nossos artigos
          </p>
          <Link
            href="/artigos"
            className="text-center py-3 px-5 xl:py-5 bg-green-600/80 hover:bg-green-600 rounded-xl
                    font-playfair text-base xl:text-xl text-white transition-colors"
          >
            Clicando aqui
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Artigos;
