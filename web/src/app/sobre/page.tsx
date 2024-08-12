import React from "react";
import AboutUsHeader from "./AboutUsHeader";
import { getAtuacaoSummary } from "@/utilities/requests/layoutRequests";
import ListAtuacoes from "./AtuacaoList";
import Socios from "./Socios";
import Image from "next/image";
import aboutusphrase from "public/svg/aboutusphrase.svg";
import aboutusphrase_mobile from "public/svg/aboutusphrase_mobile.svg";
import Contact from "@/components/geral/Contact";
import logo from "public/geral/logo.jpg";
import { Metadata } from "next";
import { AboutPage, WithContext } from "schema-dts";

export const metadata: Metadata = {
  title: "Sobre Nós - NP Advocacia",
  description: "Conheça mais sobre o nosso escritório e sobre nós",
  openGraph: {
    images: logo.src,
    title: "Sobre Nós - NP Advocacia",
    description: "Conheça mais sobre o nosso escritório e sobre nós",
  },
};

const Page: React.FC = async () => {
  const data = await getAtuacaoSummary();

  const jsonLd: WithContext<AboutPage> = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Sobre Nós",
    "@id": process.env.CLIENT_HOST + "/sobre",
    url: process.env.CLIENT_HOST + "/sobre",
    headline: "Conheça mais sobre o nosso escritório e sobre nós",
    inLanguage: "pt-BR",
    description: "Conheça mais sobre o nosso escritório e sobre nós",
    mainEntity: { "@id": process.env.CLIENT_HOST + "/sobre" },
  };

  return (
    <div className="w-screen sm:mt-20">
      <div className="w-screen h-screen ">
        <h1 className="invisible absolute z-0">Sobre</h1>
        <AboutUsHeader />
      </div>
      <div className="w-11/12 sm:w-2/3 mx-auto mb-10 mt-negative-large sm:mt-0 flex flex-col gap-y-14 sm:gap-y-24">
        <p className="font-raleway text-center text-lg sm:text-2xl text-primary-gray">
          Descubra a tranquilidade de ter a nossa equipe de advogados ao seu
          lado. Com ampla expertise e dedicação, estamos prontos para enfrentar
          seus desafios.
        </p>
        <p className="font-bebas_neue text-5xl sm:text-7xl text-center">
          Quem somos?
        </p>
        <div className=" sm:w-10/12 flex flex-col gap-y-3 mx-auto text-justify font-bai_jamjuree">
          <p>
            Nascimento & Peixoto Advogados Associados é um escritório de
            advocacia localizado na região central de Brasília, com atuação em
            todo o país.
          </p>
          <p>
            Destacamo-nos no combate de fraudes bancárias, obtendo numerosos
            resultados positivos e avaliações reais de clientes satisfeitos.
            Reconhecidos por nossa atenção máxima a cada cliente e consideração
            das particularidades de cada caso, garantimos acesso à justiça com
            qualidade.
          </p>
          <p>
            Oferecemos atendimento de excelência, buscando alcançar ágil e
            efetivamente os objetivos do cliente.
          </p>
          <p>
            Atuamos em fraudes bancárias, direito trabalhista, civil, penal,
            tributário, empresarial, administrativo, constitucional, ambiental,
            do consumidor, da família e sucessões, imobiliário, previdenciário,
            internacional, do entretenimento e propriedade intelectual, da saúde
            e bioética, marítimo e portuário, militar, agrário, do trânsito,
            desportivo, da tecnologia da informação e proteção de dados,
            educacional, eleitoral, da energia e recursos naturais, e da moda,
            trabalhista e direito autoral.
          </p>
          <p>
            Conte conosco para representar seus interesses ou defender seus
            direitos, aplicando a técnica jurídica mais adequada ao seu caso.
          </p>
        </div>
      </div>
      {data && (
        <div className="bg-dark-blue pt-10 pb-1 my-10">
          <ListAtuacoes data={data} />
        </div>
      )}
      <div>
        <Socios />
      </div>
      <div className="sm:hidden w-screen my-10">
        <Image
          src={aboutusphrase_mobile}
          alt="A injustiça num lugar qualquer é uma ameaça à justiça em todo o lugar"
          className="w-full"
          unoptimized
        />
      </div>
      <div className="invisible absolute sm:visible sm:relative w-screen my-10">
        <Image
          src={aboutusphrase}
          alt="A injustiça num lugar qualquer é uma ameaça à justiça em todo o lugar"
          className="w-full"
          unoptimized
        />
      </div>
      <div className="w-11/12 sm:w-3/4 mx-auto flex flex-col gap-y-5 sm:gap-y-0 sm:flex-row items-center mb-20">
        <div className="flex flex-col sm:w-1/2 text-center gap-y-5">
          <p className="font-bai_jamjuree text-2xl">
            Não deixe de solucionar seus problemas
          </p>
          <p className="font-bai_jamjuree">
            Pela nossa experiência sabemos que quanto mais o cliente protela a
            resolução de suas demandas, maiores as chances de aborrecimento e
            dificuldades na resposta eficaz.
          </p>
        </div>
        <div className="sm:w-2/5">
          <Contact background={false} />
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

export default Page;
