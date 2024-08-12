import { WebSite, WithContext } from "schema-dts";
import InitialScreen from "./InitialScreen";

export default function Home() {
  const jsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NP Advocacia",
    "@id": process.env.CLIENT_HOST + "/",
    url: process.env.CLIENT_HOST + "/",
    description: "Sempre prestanto a melhor serviço",
    headline: "Sempre prestanto a melhor serviço, conheça mais sobre nós!",
    inLanguage: "pt-BR",
    about: {
      "@id": process.env.CLIENT_HOST + "/",
      "@type": "Thing",
      name: "NP Advocacia",
    },
    mainEntity: { "@id": process.env.CLIENT_HOST + "/" },
    hasPart: [
      {
        "@type": "WebPage",
        "@id": process.env.CLIENT_HOST + "/atuacoes",
        description: "Conheça nossas áreas de atuações",
      },
      {
        "@type": "WebPage",
        "@id": process.env.CLIENT_HOST + "/artigos",
        description:
          "Esclareça suas dúvidas com nossos artigos disponibilizados",
      },
      {
        "@type": "AboutPage",
        "@id": process.env.CLIENT_HOST + "/sobre",
        description: "Nos conheça melhor",
      },
      {
        "@type": "ContactPage",
        "@id": process.env.CLIENT_HOST + "/contato",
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
