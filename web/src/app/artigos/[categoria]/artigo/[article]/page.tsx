import React from "react";
import {
  getArticlesMainPage,
  postArticlesRating,
} from "@/utilities/requests/layoutRequests";
import RenderHeader from "@/components/text/RenderHeader";
import RenderParagraph from "@/components/text/RenderParagraph";
import RenderImage from "@/components/text/RenderImage";
import RenderLink from "@/components/text/RenderLink";
import RenderCheackList from "@/components/text/RenderCheackList";
import Image from "next/image";
import ArticleCategoryList from "@/components/geral/ArticleCategoryList";
import { Metadata } from "next";
import logo from "public/geral/logo.jpg";
import { notFound } from "next/navigation";
import { Article, WithContext } from "schema-dts";
import Rating from "./Rating";

type Props = {
  params: { article: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getArticlesMainPage(params.article);

  if (data) {
    return {
      title: data.titulo,
      description: data.descricao,
      openGraph: {
        images: process.env.API_HOST + data.imagem,
        title: data.titulo,
        description: data.descricao,
      },
    };
  }

  return {
    title: decodeURIComponent(params.article),
    description: decodeURIComponent(params.article) + " leia sobre",
    openGraph: {
      images: logo.src,
      title: decodeURIComponent(params.article),
      description: decodeURIComponent(params.article) + " leia sobre",
    },
  };
}

const Page: React.FC<{
  params: { article: string };
}> = async ({ params }) => {
  const data = await getArticlesMainPage(params.article);

  if (!data) notFound();

  const jsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    name: data.titulo,
    headline: data.titulo,
    description: data.descricao,
    image: [process.env.API_HOST + data.imagem],
    // datePublished: "2024-01-05T08:00:00+08:00",
    // dateModified: "2024-02-05T09:20:00+08:00",
    author: [
      {
        "@type": "Person",
        name: data.autor,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      itemReviewed: {
        // "@type": "Organization",
        "@type": "CreativeWorkSeries",
        name: data.titulo,
        // headline: data.titulo,
        description: data.descricao,
        image: [process.env.API_HOST + data.imagem],
      },
      ratingValue: data.rating.value,
      ratingCount: data.rating.count,
    },
  };

  // const asdas = {
  //   "@context": "https://schema.org",
  //   "@type": "NewsArticle",
  //   "headline": "Mandado de Segurança em Concurso Público: Quando cabe?",
  //   "description":
  //     "“Saiba como utilizar o mandado de segurança para garantir seus direitos em concursos públicos. Conheça as leis envolvidas e as hipóteses de cabimento deste instrumento jurídico, resguardando seus direitos líquidos e certos diante de eventuais irregularidades no processo seletivo.”.",
  //   "image": "https://www.example.com/catcher-in-the-rye-book-cover.jpg",
  //   "datePublished": "2024-01-05T08:00:00+08:00",
  //   "dateModified": "2024-02-05T09:20:00+08:00",
  //   "author": [{ "@type": "Person", "name": " " }],
  //   "aggregateRating": {
  //     "@type": "AggregateRating",
  //     "ratingValue": "88",
  //     "bestRating": "100",
  //     "ratingCount": "20"
  //   },
  // };

  return (
    <div className="sm:mt-20">
      <div className="w-full sm:w-8/12 mx-auto sm:h-fit overflow-y-hidden sm:mt-5">
        <Image
          src={process.env.API_HOST + data.imagem}
          width={1732}
          height={550}
          alt={"Image de capa" + data.titulo}
          sizes="100vw"
          style={{
            width: "100%",
            height: "auto",
          }}
          unoptimized
          priority
        />
      </div>
      <div className="w-11/12 sm:w-8/12 mx-auto text-center">
        <h1 className="font-raleway font-bold text-custom-orange text-center my-5 text-3xl">
          {data.titulo}
        </h1>
        {/* <h1 className="font-raleway font-bold text-custom-orange text-center my-5 text-3xl">
          {request.headers.get("X-Forwarded-For")}
        </h1> */}
        <h2 className="font-raleway text-lg text-center mb-3 sm:mb-8">
          {data.descricao}
        </h2>
        <p className="font-raleway text-end font-semibold mb-2 sm:mb-8">
          {data.autor}
        </p>
      </div>
      <div className="w-11/12 sm:w-8/12 col-span-8 mx-auto sm:col-span-5">
        {data.conteudo.blocks.map((item, index) => {
          if (item.type === "Header" && item.data.text && item.data.level) {
            return <RenderHeader key={item.data.id} data={item.data} />;
          }
          if (item.type === "paragraph" && item.data.text) {
            return <RenderParagraph key={item.data.id} data={item.data} />;
          }
          if (item.type === "Checklist" && item.data.items) {
            return <RenderCheackList key={item.data.id} data={item.data} />;
          }
          if (item.type === "Image" && item.data.file) {
            return <RenderImage key={item.data.id} data={item.data} />;
          }
          if (item.type === "LinkTool" && item.data.file) {
            return <RenderLink key={item.data.id} data={item.data} />;
          }
          return <div key={item.data.id} />;
        })}
      </div>
      <div className="w-10/12 flex justify-end">
        <Rating article={data.id} rating={data.rating} />
      </div>
      <div className="w-11/12 sm:w-7/12 mx-auto mb-5 ">
        <ArticleCategoryList data={data.categorias} />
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
