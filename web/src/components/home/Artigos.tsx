import React from "react";
import artigos from "public/svg/artigos.svg";
import Image from "next/image";
import { artigosFrontPage } from "../../../utilities/types";
import Link from "next/link";

// import { Container } from './styles';

const Artigos: React.FC<{ data: artigosFrontPage[] }> = ({ data }) => {
  return (
    <div className="w-full mt-10">
      <div className="mb-negative-large ml-56">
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
      <div className=" bg-custom-blue pt-32 pb-5 flex justify-center flex-col mb-10">
        <div className="w-4/6 grid grid-cols-3 gap-x-5 mx-auto">
          {data.map((item) => (
            <Link
              href={"#"}
              key={item.id}
              className="bg-white flex flex-col hover:scale-105 transition-all"
            >
              <div className="h-60 overflow-y-hidden">
                <Image
                  src={process.env.API_HOST + item.imagem}
                  alt={item.titulo}
                  width={315}
                  height={210}
                  sizes="100%"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </div>
              <h3 className="text-center font-raleway font-semibold text-lg my-3">
                {item.titulo}
              </h3>
              <button
                className="w-full text-center p-5 bg-custom-orange-btn hover:bg-custom-orange
                    font-raleway text-xl text-white transition-colors"
              >
                Confira
              </button>
            </Link>
          ))}
        </div>
        <div className="flex justify-center mt-20 items-center gap-x-10">
          <p className="font-playfair text-white text-lg">
            Conheça mais sobre nossos artigos
          </p>
          <Link
            href={"#"}
            className="text-center p-5 bg-green-600/80 hover:bg-green-600 rounded-xl
                    font-playfair text-xl text-white transition-colors"
          >
            Clicando aqui
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Artigos;
