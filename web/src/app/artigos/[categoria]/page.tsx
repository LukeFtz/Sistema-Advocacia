import React from "react";
import { getArtigosCategoryList } from "../../../../utilities/requests/layoutRequests";
import Image from "next/image";

const Page: React.FC<{ params: { categoria: string } }> = async ({
  params,
}) => {
  const data = await getArtigosCategoryList(params.categoria);
  console.log(data);
  if (!data) return <div />;
  return (
    <div className="w-full">
      <h2 className="w-full font-raleway text-center text-3xl my-5">Artigos</h2>
      <div className="w-20 h-20 mx-auto">
        <Image
          src={process.env.API_HOST_CLIENT + data.icon}
          alt={"Icone " + data.category}
          width={100}
          height={100}
          sizes="100vw"
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>
      <h2 className="w-full font-raleway text-center text-3xl my-5">
        {data.category}
      </h2>
      <div className="w-3/5 mx-auto">
        <div className="shadow-card-options">
          <div className="h-128  overflow-y-hidden">
            <Image
              src={process.env.API_HOST + data.data[0].imagem}
              alt={"Imagem " + data.data[0].titulo}
              width={100}
              height={100}
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>
          <h2 className="font-playfair text-xl text-center mt-3">
            {data.data[0].titulo}
          </h2>
          <p className="font-raleway text-center mt-5 pb-3">Leia Sobre</p>
        </div>
        <div className="grid grid-cols-3 my-5 gap-3">
          {data.data.map((item) => (
            <div
              key={item.id}
              className="flex justify-center shadow-card-options"
            >
              <div className="h-56 overflow-y-hidden">
                <Image
                  src={process.env.API_HOST + item.imagem}
                  alt={"Imagem " + item.titulo}
                  width={100}
                  height={100}
                  sizes="100vw"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
