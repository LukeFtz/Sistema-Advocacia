import { WebPage, WithContext } from "schema-dts";
import InitialScreen from "./InitialScreen";

export default function Home() {
  const jsonLd: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "NP-Advocacia",
    "@id": process.env.CLIENT_HOST + "/#site",
    url: process.env.CLIENT_HOST + "/",
    inLanguage: "pt-BR",
    about: {
      "@id": process.env.CLIENT_HOST + "/",
      "@type": "Thing",
      name: "NP-Advocacia",
    },
    mainEntity: { "@id": process.env.CLIENT_HOST + "/" },
    potentialAction: [
      {
        "@type": "TakeAction",
        "@id": process.env.CLIENT_HOST + "/atuacoes",
        target: process.env.CLIENT_HOST + "/atuacoes",
        description: "Conheça nossas áreas de atuações",
      },
      {
        "@type": "TakeAction",
        "@id": process.env.CLIENT_HOST + "/artigos",
        target: process.env.CLIENT_HOST + "/artigos",
        description:
          "Esclareça suas dúvidas com nossos artigos disponibilizados",
      },
      {
        "@type": "TakeAction",
        "@id": process.env.CLIENT_HOST + "/sobre",
        target: process.env.CLIENT_HOST + "/sobre",
        description: "Nos conheça melhor",
      },
      {
        "@type": "TakeAction",
        "@id": process.env.CLIENT_HOST + "/contato",
        target: process.env.CLIENT_HOST + "/contato",
        description: "Entre em contato conosco",
      },
    ],
  };

  return (
    <div className="w-screen">
      <InitialScreen />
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
}
