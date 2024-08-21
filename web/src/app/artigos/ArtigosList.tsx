import React from "react";
import { artigoGeneral } from "@/utilities/types";
import Image from "next/image";
import horizontalline from "public/svg/horizontalline.svg";
import Link from "next/link";

const ArtigosList: React.FC<{ data: artigoGeneral[] }> = ({ data }) => {
  let firstDestaques = -1;
  let secondDestaques = -1;
  let thirdDestaques = -1;
  // console.log(data[0].data);
  return (
    <div className="w-full my-5">
      {data
        .filter((item, _i) => {
          if (firstDestaques === -1) {
            firstDestaques = _i;
          } else if (secondDestaques === -1) {
            secondDestaques = _i;
          } else if (thirdDestaques === -1) {
            thirdDestaques = _i;
          }
          return item.name === "Destaques";
        })
        .map((_item, index) => (
          <div className="w-full" key={_item.name}>
            <h2 className="text-center font-raleway text-3xl my-10">
              {_item.name}
            </h2>
            <div></div>
            <div className="bg-custom-orange-btn py-3 sm:bg-transparent sm:grid sm:grid-cols-3 gap-5 mt-10">
              {_item.data[firstDestaques] && (
                <Link
                  href={
                    "/artigos/" +
                    encodeURIComponent(_item.name) +
                    "/artigo/" +
                    encodeURIComponent(_item.data[firstDestaques].titulo)
                  }
                  className="w-11/12 bg-white mx-auto sm:w-full sm:col-span-2 shadow-card-options sm:hover:scale-102 transition-transform flex flex-col"
                >
                  <div className="h-50h overflow-y-hidden">
                    <Image
                      src={
                        // process.env.API_HOST + _item.data[firstDestaques].imagem
                        process.env.API_HOST_CLIENT +
                        _item.data[firstDestaques].imagem
                      }
                      alt={"Imagem " + _item.data[firstDestaques].titulo}
                      width={660}
                      height={441}
                      sizes="100%"
                      style={{
                        width: "100%",
                        height: "auto",
                      }}
                      unoptimized
                    />
                  </div>
                  <h2 className="font-raleway font-semibold text-center text-2xl my-5">
                    {_item.data[firstDestaques].titulo}
                  </h2>
                  <div className="font-raleway text-center mb-3 text-lg">
                    Leia Mais
                  </div>
                </Link>
              )}

              <div
                className="w-11/12 mx-auto sm:mx-0 sm:w-full mt-3 sm:mt-0 snap-x snap-proximity 
                overflow-x-scroll sm:snap-none sm:overflow-x-visible
                flex sm:flex-col justify-between gap-x-2 sm:gap-x-none sm:gap-y-5"
              >
                {_item.data[secondDestaques] && (
                  <Link
                    href={
                      "/artigos/" +
                      encodeURIComponent(_item.name) +
                      "/artigo/" +
                      encodeURIComponent(_item.data[secondDestaques].titulo)
                    }
                    className="w-mobile-articles sm:w-full shadow-card-options bg-white
                  snap-always snap-mandator snap-center
                  sm:hover:scale-102 transition-transform flex flex-col"
                  >
                    <div className="w-mobile-articles sm:w-full h-20h overflow-y-hidden">
                      <Image
                        src={
                          // process.env.API_HOST +
                          process.env.API_HOST_CLIENT +
                          _item.data[secondDestaques].imagem
                        }
                        alt={"Imagem " + _item.data[secondDestaques].titulo}
                        width={660}
                        height={441}
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        unoptimized
                      />
                    </div>
                    <h2 className="font-raleway font-semibold text-center text-lg sm:text-xl my-2">
                      {_item.data[secondDestaques].titulo}
                    </h2>
                    <div className="font-raleway text-center mb-1 text-lg">
                      Leia Mais
                    </div>
                  </Link>
                )}
                {_item.data[thirdDestaques] && (
                  <Link
                    href={
                      "/artigos/" +
                      encodeURIComponent(_item.name) +
                      "/artigo/" +
                      encodeURIComponent(_item.data[thirdDestaques].titulo)
                    }
                    className="w-mobile-articles sm:w-full shadow-card-options bg-white sm:hover:scale-102 transition-transform flex flex-col"
                  >
                    <div className="w-mobile-articles sm:w-full h-20h overflow-y-hidden snap-always snap-center">
                      <Image
                        src={
                          // process.env.API_HOST + _item.data[thirdDestaques].imagem
                          process.env.API_HOST_CLIENT +
                          _item.data[thirdDestaques].imagem
                        }
                        alt={"Imagem " + _item.data[thirdDestaques].titulo}
                        width={660}
                        height={441}
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        unoptimized
                      />
                    </div>
                    <h2 className="font-raleway font-semibold text-center text-xl my-2">
                      {_item.data[thirdDestaques].titulo}
                    </h2>
                    <div className="font-raleway text-center mb-1 text-lg">
                      Leia Mais
                    </div>
                  </Link>
                )}
              </div>
            </div>
            <div className="font-raleway text-center mb-3 text-xl my-10">
              <Link href={"/artigos/" + _item.name + "/pagina/1"}>
                Veja Mais Artigos
              </Link>
            </div>
          </div>
        ))}
      <div className="mx-auto w-3/4 my-5 sm:my-16">
        <Image src={horizontalline} alt="Artigo icone" className="w-full" />
      </div>
      <div className="mx-auto w-full sm:w-4/5 sm:overflow-x-visible">
        {data.length > 0 &&
          data.map((item, index) => {
            if (item.name === "Destaques" || item.name === "Gerais") {
              return <div key={item.name} />;
            } else {
              return (
                <div
                  key={item.name}
                  className="my-5 flex flex-col justify-center "
                >
                  <div className="w-11/12 sm:w-full mx-auto flex items-center ">
                    <div>
                      <Image
                        src={process.env.API_HOST_CLIENT + item.icon}
                        alt="Artigo icone"
                        width={75}
                        height={75}
                        unoptimized
                      />
                    </div>
                    <p className="w-fit text-lg sm:text-2xl font-raleway mx-2 sm:mx-10">
                      {item.name}
                    </p>
                    <div className="h-px grow bg-gray-500" />
                    <div className="bg-custom-orange-btn px-1 sm:px-3 py-3 sm:py-5 flex text-center items-center  font-raleway">
                      ARTIGOS
                    </div>
                  </div>
                  <div
                    className="w-11/12 sm:w-10/12 flex sm:flex-none mx-auto sm:grid sm:grid-cols-3 gap-x-3 mt-5
                 snap-x snap-proximity 
                 overflow-x-scroll sm:snap-none sm:overflow-x-visible"
                  >
                    {item.data.map((artigo) => (
                      <Link
                        href={
                          "/artigos/" +
                          encodeURIComponent(item.name) +
                          "/artigo/" +
                          encodeURIComponent(artigo.titulo)
                        }
                        key={artigo.id}
                        className="w-mobile-articles sm:w-full shadow-card-options
                       flex flex-col justify-between snap-always snap-center sm:hover:scale-102 transition-transform"
                      >
                        <div className="h-52 overflow-y-hidden w-mobile-articles sm:w-full">
                          <Image
                            // src={process.env.API_HOST + artigo.imagem}
                            src={process.env.API_HOST_CLIENT + artigo.imagem}
                            alt={"Imagem do artigo" + artigo.titulo}
                            width={253}
                            height={170}
                            sizes="100vw"
                            style={{
                              width: "100%",
                              height: "auto",
                            }}
                            unoptimized
                          />
                        </div>
                        <h3 className="font-raleway font-semibold text-center px-2 my-4">
                          {artigo.titulo}
                        </h3>
                        <div className="w-full py-4 bg-custom-orange font-raleway text-center text-white">
                          Confira
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="col-span-3 text-xl font-raleway text-end my-5 me-3">
                    <Link
                      href={"/artigos/" + encodeURI(item.name) + "/pagina/1"}
                      className="hover:text-custom-orange"
                    >
                      Ver mais Artigos
                    </Link>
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
