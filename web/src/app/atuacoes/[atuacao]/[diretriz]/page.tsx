import React from "react";
import { getDiretrizMainPage } from "../../../../../utilities/requests/layoutRequests";
import { notFound } from "next/navigation";
import Image from "next/image";
import ListAtuacoes from "../ListAtuacoes";
import Contact from "@/components/geral/Contact";
import Atuacao from "../page";
import Link from "next/link";

import { Metadata } from "next";
import logo from "public/geral/logo.jpg";
import RenderDoc from "@/components/text/RenderDoc";
import { WebPage, WithContext } from "schema-dts";

type Props = {
  params: { atuacao: string; diretriz: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getDiretrizMainPage(params.atuacao, params.diretriz);

  if (data) {
    return {
      title: data.diretriz.nome,
      description: data.diretriz.descricao,
      openGraph: {
        images: process.env.API_HOST + data.diretriz.imagem,
        title: data.diretriz.nome,
        description: data.diretriz.descricao,
      },
    };
  }

  return {
    title: decodeURIComponent(params.diretriz),
    description:
      "Especificação do serviço " + decodeURIComponent(params.diretriz),
    openGraph: {
      images: logo.src,
      title: decodeURIComponent(params.diretriz),
      description:
        "Especificação do serviço " + decodeURIComponent(params.diretriz),
    },
  };
}

const Diretriz: React.FC<{
  params: { atuacao: string; diretriz: string };
}> = async ({ params }) => {
  const data = await getDiretrizMainPage(params.atuacao, params.diretriz);

  if (!data) notFound();

  const jsonLd: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.diretriz.nome,
    "@id":
      process.env.CLIENT_HOST +
      "/atuacoes/" +
      encodeURI(params.atuacao) +
      "/" +
      encodeURI(data.diretriz.nome),
    url:
      process.env.CLIENT_HOST +
      "/atuacoes/" +
      encodeURI(params.atuacao) +
      "/" +
      encodeURI(data.diretriz.nome),
    inLanguage: "pt-BR",
    headline: data.diretriz.descricao,
    mainEntityOfPage: {
      "@id":
        process.env.CLIENT_HOST +
        "/atuacoes/" +
        encodeURI(params.atuacao) +
        "/" +
        encodeURI(data.diretriz.nome),
    },
  };

  return (
    <div className="w-full sm:mt-20">
      <div className="w-full flex items-center flex-col">
        <div className="w-full h-64 sm:h-96 overflow-y-hidden ">
          <Image
            src={process.env.API_HOST_CLIENT + data.diretriz.imagem} //Check Host Side
            width={1732}
            height={550}
            alt={"Image de capa" + data.diretriz.nome}
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
            }}
            unoptimized
            priority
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
        <div className="w-full sm:w-3/4 grid grid-cols-8  mt-2">
          <div className="w-11/12 col-span-8 mx-auto sm:col-span-5">
            <RenderDoc data={data.diretriz.conteudo} />
          </div>
          <div className="col-span-8 mx-1 sm:col-span-3">
            <div className="h-full">
              <div className="sticky top-10">
                <Contact background={false} />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-center bg-gray-200 my-10">
          <div className="w-11/12 sm:w-3/5 flex items-center flex-col">
            <h4 className="font-cinzel font-semibold text-custom-orange text-2xl mt-5">
              Veja outras diretrizes
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 my-5">
              {data.diretrizesList.map((item) => (
                <Link
                  href={
                    "/atuacoes/" +
                    encodeURIComponent(params.atuacao) +
                    "/" +
                    encodeURIComponent(item.nome)
                  }
                  key={item.id}
                  className="font-raleway font-bold text-center my-2 hover:text-custom-orange hover:cursor-pointer transition-colors"
                >
                  {item.nome}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full sm:w-3/5 mx-auto">
          <ListAtuacoes data={data.list} />
        </div>
      </div>
      <section>
        {/* Add JSON-LD to your page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* ... */}
      </section>
    </div>
  );
};

export default Diretriz;
