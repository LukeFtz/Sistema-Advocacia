import React from "react";
import { getAtuacaoMainPage } from "../../../../utilities/requests/layoutRequests";
import { notFound } from "next/navigation";
import Image from "next/image";
import RenderParagraph from "../../../components/text/RenderParagraph";
import RenderHeader from "../../../components/text/RenderHeader";
import RenderCheackList from "../../../components/text/RenderCheackList";

const Atuacao: React.FC<{ params: { atuacao: string } }> = async ({
  params,
}) => {
  const data = await getAtuacaoMainPage(params.atuacao);
  if (!data) notFound();

  return (
    <div className="w-full">
      {process.env.API_HOST_SERVER && process.env.API_HOST_CLIENT ? (
        <div className="w-full">
          <div className="w-full h-96 overflow-y-hidden ">
            <div className="absolute w-full h-96 flex flex-col justify-center items-center z-10 text-white backdrop-brightness-50">
              <Image
                src={process.env.API_HOST_CLIENT + data.atuacao.icone} //Check Host Side
                width={134}
                height={134}
                alt={"Icone " + data.atuacao.nome}
              />
              <h1 className="font-bebas_neue text-5xl mt-5">
                {data.atuacao.nome}
              </h1>
            </div>
            <Image
              src={process.env.API_HOST_SERVER + data.atuacao.imagem}
              width={1732}
              height={550}
              alt={"Image de capa" + data.atuacao.nome}
              sizes="100vw"
              // Make the image display full width
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>
          <div className="w-full flex justify-center">
            <div className="w-3/4">
              {data.atuacao.conteudo.blocks.map((item, index) => {
                if (
                  item.type === "Header" &&
                  item.data.text &&
                  item.data.level
                ) {
                  // return <div key={index}>a</div>;
                  return <RenderHeader key={index} data={item.data} />;
                }
                if (item.type === "paragraph" && item.data.text) {
                  // return <div key={index}>a</div>;
                  return <RenderParagraph key={index} data={item.data} />;
                }
                if (item.type === "Checklist" && item.data.items) {
                  // return <div key={index}>a</div>;
                  return <RenderCheackList key={index} data={item.data} />;
                }
                return <div key={index} />;
              })}
            </div>
          </div>
        </div>
      ) : (
        <div>{data.atuacao.nome}</div>
      )}
    </div>
  );
};

export default Atuacao;
