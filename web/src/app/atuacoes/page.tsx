import React from "react";
import { getAtuacaoList } from "@/utilities/requests/layoutRequests";
import AtuacaoList from "./AtuacaoList";
import { Metadata } from "next";
import logo from "public/geral/logo.jpg";
import { ItemList, WithContext } from "schema-dts";

export const metadata: Metadata = {
  title: "Áreas de Atuações - NP Advocacia",
  description: "Áreas os quais prestamos serviços",
  openGraph: {
    images: logo.src,
    title: "Áreas de Atuações - NP Advocacia",
    description: "Áreas os quais prestamos serviços",
  },
};

const Page: React.FC = async () => {
  const data = await getAtuacaoList();

  if (!data) return <div />;

  const jsonLd: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Lista de áreas de atuação",
    "@id": process.env.CLIENT_HOST + "/atuacoes",
    url: process.env.CLIENT_HOST + "/atuacoes",
    mainEntityOfPage: { "@id": process.env.CLIENT_HOST + "/atuacoes" },
    itemListElement: data.map((item, _i) => {
      return {
        "@type": "ListItem",
        position: _i + 1,
        item: {
          "@type": "Service",
          "@id": process.env.CLIENT_HOST + "/atuacoes/" + encodeURI(item.nome),
          url: process.env.CLIENT_HOST + "/atuacoes/" + encodeURI(item.nome),
          name: item.nome,
          description: "Serviços voltados para " + item.nome,
        },
      };
    }),
  };

  return (
    <div className="flex justify-center sm:mt-20">
      <AtuacaoList atuacaoList={data} />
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

export default Page;
