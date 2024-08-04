import React from "react";
import { getAtuacaoMainPage } from "@/utilities/requests/layoutRequests";
import { notFound } from "next/navigation";
import Image from "next/image";
import RenderParagraph from "@/components/text/RenderParagraph";
import RenderHeader from "@/components/text/RenderHeader";
import RenderCheackList from "@/components/text/RenderCheackList";
import ListDiretrizes from "./ListDiretrizes";
import Contact from "@/components/geral/Contact";
import ListAtuacoes from "./ListAtuacoes";
import RenderImage from "@/components/text/RenderImage";
import RenderLink from "@/components/text/RenderLink";
import { Metadata } from "next";
import logo from "public/geral/logo.jpg";

type Props = {
  params: { atuacao: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getAtuacaoMainPage(params.atuacao);

  if (data) {
    return {
      title: data.atuacao.nome,
      description: "Serviços voltados a " + data.atuacao.nome,
      openGraph: {
        images: process.env.API_HOST + data.atuacao.imagem,
        title: data.atuacao.nome,
        description: "Serviços voltados a " + data.atuacao.nome,
      },
    };
  }

  return {
    title: decodeURIComponent(params.atuacao),
    description: "Serviços voltados a " + decodeURIComponent(params.atuacao),
    openGraph: {
      images: logo.src,
      title: decodeURIComponent(params.atuacao),
      description:
        "Serviços voltados à área de" + decodeURIComponent(params.atuacao),
    },
  };
}

const Atuacao: React.FC<{ params: { atuacao: string } }> = async ({
  params,
}) => {
  const data = await getAtuacaoMainPage(params.atuacao);
  if (!data) notFound();

  return (
    <div className="w-full sm:mt-20">
      {process.env.API_HOST && process.env.API_HOST_CLIENT ? (
        <div className="w-full">
          <div className="w-full h-56 sm:h-96 overflow-y-hidden ">
            <div className="absolute w-full h-56 sm:h-96 flex flex-col justify-center items-center z-10 text-white backdrop-brightness-50">
              <div className="w-20 sm:w-28 flex justify-center">
                <Image
                  src={process.env.API_HOST_CLIENT + data.atuacao.icone} //Check Host Side
                  width={134}
                  height={134}
                  alt={"Icone " + data.atuacao.nome}
                  sizes="100vw"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  unoptimized
                  priority
                />
              </div>
              <h1 className="font-bebas_neue text-4xl sm:text-5xl mt-5">
                {data.atuacao.nome}
              </h1>
            </div>
            <Image
              src={process.env.API_HOST_CLIENT + data.atuacao.imagem} //Check Host Side
              width={1732}
              height={550}
              alt={"Image de capa" + data.atuacao.nome}
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
              unoptimized
            />
          </div>
          <div className="w-full flex justify-center">
            <div className="w-11/12 sm:w-3/5">
              {/* {data.atuacao.conteudo.blocks.map((item, index) => {
                if (
                  item.type === "Header" &&
                  item.data.text &&
                  item.data.level
                ) {
                  return <RenderHeader key={item.data.id} data={item.data} />;
                }
                if (item.type === "paragraph" && item.data.text) {
                  return (
                    <RenderParagraph key={item.data.id} data={item.data} />
                  );
                }
                if (item.type === "Checklist" && item.data.items) {
                  return (
                    <RenderCheackList key={item.data.id} data={item.data} />
                  );
                }
                if (item.type === "Image" && item.data.file) {
                  return <RenderImage key={item.data.id} data={item.data} />;
                }
                <div>{item.type}</div>;
                if (item.type === "LinkTool" && item.data.file) {
                  return <RenderLink key={item.data.id} data={item.data} />;
                }
                return <div key={item.data.id} />;
              })} */}
              <div className="w-full sm:w-11/12 flex mx-auto flex-col">
                <div className="text-center text-2xl font-raleway my-10">
                  Atuamos nas segintes diretrizes
                </div>
                <ListDiretrizes
                  data={data.diretrizes}
                  atuacao={params.atuacao}
                />
              </div>
            </div>
          </div>
          <div className="mt-10 mb-20 h-screen sm:h-90h w-screen overflow-y-hidden flex justify-center sm:justify-end items-center">
            <div className="w-screen h-screen sm:h-90h overflow-y-hidden absolute">
              <div className="invisible absolute sm:visible sm:relative">
                <Image
                  src={process.env.API_HOST_CLIENT + data.atuacao.imagem_page} //Check Host Side
                  width={1797}
                  height={944}
                  alt={"Image de fundo pra contato" + data.atuacao.nome}
                  sizes="100vw"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <div className="visible relative sm:hidden h-screen">
                <Image
                  src={process.env.API_HOST_CLIENT + data.atuacao.imagem_page} //Check Host Side
                  width={852}
                  height={393}
                  alt={"Image de fundo pra contato" + data.atuacao.nome}
                  sizes="100vh"
                  style={{
                    width: "auto",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  unoptimized
                />
              </div>
            </div>
            <div
              className="w-11/12 sm:w-4/12 h-fit flex flex-col justify-center items-center backdrop-blur-sm 
              backdrop-brightness-110 backdrop-contrast-125 mb-5 mt-5 rounded-2xl
              border-8 border-black/50 shadow-card sm:me-32"
            >
              <Contact background={true} />
            </div>
          </div>
          <div className="w-full sm:w-3/5 mx-auto">
            <ListAtuacoes data={data.list} />
          </div>
        </div>
      ) : (
        <div>{data.atuacao.nome}</div>
      )}
    </div>
  );
};

export default Atuacao;
