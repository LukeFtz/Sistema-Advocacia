import React from "react";
import { getArtigosGeneralList } from "@/utilities/requests/layoutRequests";
import artigos from "public/svg/articles.svg";
import Image from "next/image";
import ArtigosList from "./ArtigosList";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import logo from "public/geral/logo.jpg";
import { ItemList, WithContext } from "schema-dts";

export const metadata: Metadata = {
  title: "Artigos Advocatícios",
  description: "Artigos que visam esclarecer temas da advocacia",
  openGraph: {
    images: logo.src,
    title: "Artigos Advocatícios",
    description: "Artigos que visam esclarecer temas da advocacia",
  },
};

const ArtigosGeneral: React.FC = async () => {
  const data = await getArtigosGeneralList();
  if (!data) notFound();

  const jsonLd: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Categorias de artigos",
    "@id": process.env.CLIENT_HOST + "/artigos",
    url: process.env.CLIENT_HOST + "/artigos",
    mainEntityOfPage: { "@id": process.env.CLIENT_HOST + "/artigos" },
    itemListElement: data.map((item, _i) => {
      return {
        "@type": "ListItem",
        position: _i + 1,
        item: {
          "@type": "Service",
          "@id": process.env.CLIENT_HOST + "/artigos/" + encodeURI(item.name),
          url: process.env.CLIENT_HOST + "/artigos/" + encodeURI(item.name),
          name: item.name,
          description: "Artigos voltados para " + item.name,
        },
      };
    }),
  };

  return (
    <div className="flex justify-center flex-col items-center sm:mt-20">
      <div className="w-11/12 sm:w-3/5 flex justify-center flex-col">
        <div className="w-full flex flex-col sm:flex-row items-center mt-10">
          <div className="my-auto w-6/12 sm:w-4/12">
            <div className="my-auto mx-10">
              <Image
                src={artigos}
                alt="Artigo icone"
                className="w-full"
                priority
              />
            </div>
          </div>
          <div className="basis-3/4 text-center sm:ms-5">
            <h1 className="font-raleway text-4xl sm:text-2xl lg:text-3xl xl:text-4xl">
              Artigos
            </h1>
            <p className="font-raleway mt-5 sm:text-sm xl:text-base">
              Disponibilizamos artigos com intuito de abordar assuntos complexos
              e disponibiliza-los de uma forma simples de serem compreendidas
            </p>
          </div>
        </div>
      </div>
      <div className="w-full sm:w-3/4">
        <ArtigosList data={data} />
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

export default ArtigosGeneral;
