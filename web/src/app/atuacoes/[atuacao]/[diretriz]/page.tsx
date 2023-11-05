import React from "react";
import { getDiretrizMainPage } from "../../../../../utilities/requests/layoutRequests";
import { notFound } from "next/navigation";
import Image from "next/image";
import ListAtuacoes from "../ListAtuacoes";
import dynamic from "next/dynamic";

const Diretriz: React.FC<{
  params: { atuacao: string; diretriz: string };
}> = async ({ params }) => {
  const data = await getDiretrizMainPage(params.atuacao, params.diretriz);
  const DiretrizContent = dynamic(() => import("./DiretrizContent"), {
    loading: () => <p>Loading...</p>,
  });

  if (!data) notFound();

  return (
    <div className="w-full">
      <div className="w-full flex items-center flex-col">
        <div className="w-full h-64 sm:h-96 overflow-y-hidden ">
          <Image
            src={process.env.API_HOST_SERVER + data.diretriz.imagem}
            width={1732}
            height={550}
            alt={"Image de capa" + data.diretriz.nome}
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </div>
        <div className="sm:w-3/4">
          <h1 className="font-raleway font-bold text-custom-orange text-center my-5 text-3xl">
            {data.diretriz.nome}
          </h1>
          <h2 className="font-raleway text-lg text-center mb-8">
            {data.diretriz.descricao}
          </h2>
        </div>
        <DiretrizContent data={data.diretriz} />
        <div className="w-full flex justify-center bg-gray-200 my-10">
          <div className="w-11/12 sm:w-3/5 flex items-center flex-col">
            <h4 className="font-cinzel font-semibold text-custom-orange text-2xl mt-5">
              Veja outras diretrizes
            </h4>
            <div className="grid grid-cols-2 my-5">
              {data.diretrizesList.map((item) => (
                <div
                  key={item.id}
                  className="font-raleway font-bold text-center my-2 hover:text-custom-orange hover:cursor-pointer transition-colors"
                >
                  {item.nome}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full sm:w-3/5 mx-auto">
          <ListAtuacoes data={data.list} />
        </div>
      </div>
    </div>
  );
};

export default Diretriz;
