import React from "react";
import ContactHeader from "./ContactHeader";
import ContactComponent from "./ContactComponent";
import OthersContacts from "./OthersContacts";
import WorkingTime from "./WorkingTime";
import logo from "public/geral/logo.jpg";
import { Metadata } from "next";
import Location from "./Location";
import { ContactPage, WithContext } from "schema-dts";
import ListAtuacoes from "../sobre/AtuacaoList";
import { getAtuacaoSummary } from "@/utilities/requests/layoutRequests";

export const metadata: Metadata = {
  title: "Contato - NP Advocacia",
  description:
    "Disponibilizamos os nossos contatos, entre em contato agora mesmo!",
  openGraph: {
    images: logo.src,
    title: "Contato - NP Advocacia",
    description:
      "Disponibilizamos os nossos contatos, entre em contato agora mesmo!",
  },
};

const Page: React.FC = async () => {
  const data = await getAtuacaoSummary();

  const jsonLd: WithContext<ContactPage> = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contato",
    "@id": process.env.CLIENT_HOST + "/contato",
    url: process.env.CLIENT_HOST + "/contato",
    inLanguage: "pt-BR",
    headline:
      "Disponibilizamos os nossos contatos, entre em contato agora mesmo!",
    description:
      "Disponibilizamos os nossos contatos, entre em contato agora mesmo!",
    mainEntity: { "@id": process.env.CLIENT_HOST + "/contato" },
  };

  return (
    <div className="w-screen sm:mt-20">
      <h1 className="invisible absolute z-0">Nosso Contato</h1>
      <ContactHeader />
      <div className="w-screen sm:w-10/12 mx-auto">
        <p className="font-bai_jamjuree text-2xl sm:text-5xl ms-10 sm:ms-32 text-custom-orange">
          Resposta rápida para
          <br />
          solução do seu
          <br />
          problema
        </p>
        <div className="w-full">
          <ContactComponent />
        </div>
      </div>
      <div className="w-full">
        <OthersContacts />
      </div>

      <div>
        <Location />
      </div>
      <div>
        <WorkingTime />
      </div>
      <div className="font-bai_jamjuree text-center my-20 sm:my-28 text-2xl sm:text-4xl">
        Estamos te aguardando!
      </div>
      {data && (
        <div className="bg-dark-blue pt-10 pb-1 my-10">
          <ListAtuacoes data={data} />
        </div>
      )}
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
