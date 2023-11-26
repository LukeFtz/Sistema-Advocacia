import React from "react";
import { artigoGeneral } from "../../../utilities/types";
import Image from "next/image";
import horizontalline from "public/svg/horizontalline.svg";

// import { Container } from './styles';

const ArtigosList: React.FC<{ data: artigoGeneral[] }> = ({ data }) => {
  return (
    <div className="w-full my-5">
      {data
        .filter((item) => item.name === "Destaques")
        .map((item) => (
          <div className="w-full" key={item.name}>
            <h3 className="text-center font-raleway text-3xl my-10">
              {item.name}
            </h3>
            <div className="grid grid-cols-3 gap-5 mt-10">
              <div className="col-span-2 shadow-card-options hover:scale-102 transition-transform flex flex-col">
                <div className="h-50h overflow-y-hidden">
                  <Image
                    src={process.env.API_HOST_SERVER + item.data[0].imagem}
                    alt={"Imagem " + item.data[0].titulo}
                    width={660}
                    height={441}
                    sizes="100%"
                    style={{
                      width: "100%",
                      height: "auto",
                    }}
                  />
                </div>
                <h2 className="font-raleway font-semibold text-center text-2xl my-5">
                  {item.data[0].titulo}
                </h2>
                <div className="font-raleway text-center mb-3 text-xl">
                  Leia Mais
                </div>
              </div>
              <div className="flex flex-col justify-between gap-y-5">
                <div className="shadow-card-options hover:scale-102 transition-transform flex flex-col">
                  <div className="h-20h overflow-y-hidden">
                    <Image
                      src={process.env.API_HOST_SERVER + item.data[1].imagem}
                      alt={"Imagem " + item.data[1].titulo}
                      width={660}
                      height={441}
                      sizes="100vw"
                      style={{
                        width: "100%",
                        height: "auto",
                      }}
                    />
                  </div>
                  <h2 className="font-raleway font-semibold text-center text-xl my-2">
                    {item.data[1].titulo}
                  </h2>
                  <div className="font-raleway text-center mb-1 text-xl">
                    Leia Mais
                  </div>
                </div>
                <div className="shadow-card-options hover:scale-102 transition-transform flex flex-col">
                  <div className="h-20h overflow-y-hidden">
                    <Image
                      src={process.env.API_HOST_SERVER + item.data[2].imagem}
                      alt={"Imagem " + item.data[2].titulo}
                      width={660}
                      height={441}
                      sizes="100vw"
                      style={{
                        width: "100%",
                        height: "auto",
                      }}
                    />
                  </div>
                  <h2 className="font-raleway font-semibold text-center text-xl my-2">
                    {item.data[2].titulo}
                  </h2>
                  <div className="font-raleway text-center mb-1 text-xl">
                    Leia Mais
                  </div>
                </div>
              </div>
            </div>
            <div className="font-raleway text-center mb-3 text-xl my-10">
              Veja Mais Artigos
            </div>
          </div>
        ))}
      <div className="mx-auto w-3/4 my-5 sm:my-16">
        <Image src={horizontalline} alt="Artigo icone" className="w-full" />
      </div>
      <div className="mx-auto w-4/5">
        {data.map((item) => {
          if (item.name === "Destaques") {
            return <div key={item.name} />;
          } else {
            return (
              <div
                key={item.name}
                className="my-5 flex flex-col justify-center"
              >
                <div className="flex items-center">
                  <div>
                    <Image
                      src={process.env.API_HOST_CLIENT + item.icon}
                      alt="Artigo icone"
                      width={100}
                      height={100}
                    />
                  </div>
                  <p className="w-fit text-2xl font-raleway mx-10">
                    {item.name}
                  </p>
                  <div className="h-px grow bg-gray-500" />
                  <div className="bg-custom-orange-btn px-3 py-5 flex text-center items-center  font-raleway">
                    ARTIGOS
                  </div>
                </div>
                <div className="w-10/12 mx-auto grid grid-cols-3 gap-x-3 mt-5">
                  {item.data.map((artigo) => (
                    <div
                      key={artigo.id}
                      className="shadow-card-options hover:scale-102 transition-transform flex flex-col justify-between"
                    >
                      <div className="h-52 overflow-y-hidden">
                        <Image
                          src={process.env.API_HOST + artigo.imagem}
                          alt={"Imagem do artigo" + artigo.titulo}
                          width={253}
                          height={170}
                          sizes="100vw"
                          style={{
                            width: "100%",
                            height: "auto",
                          }}
                        />
                      </div>
                      <h3 className="font-raleway font-semibold text-center px-2 my-4">
                        {artigo.titulo}
                      </h3>
                      <div className="w-full py-4 bg-custom-orange font-raleway text-center text-white">
                        Confira
                      </div>
                    </div>
                  ))}
                  <div className="col-span-3 text-xl font-raleway text-end my-5">
                    Ver mais Artigos
                  </div>
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default ArtigosList;
