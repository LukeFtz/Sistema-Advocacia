import React from "react";
import {
  getArticlesMainPage,
  postArticlesRating,
} from "@/utilities/requests/layoutRequests";
import Image from "next/image";
import ArticleCategoryList from "@/components/geral/ArticleCategoryList";
import { Metadata } from "next";
import logo from "public/geral/logo.jpg";
import { notFound } from "next/navigation";
import { Article, WithContext } from "schema-dts";
import Rating from "./Rating";
import RenderDoc from "@/components/text/RenderDoc";

type Props = {
  params: { article: string; categoria: string };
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
  params: { article: string; categoria: string };
}> = async ({ params }) => {
  const data = await getArticlesMainPage(params.article);
  if (!data) notFound();

  const jsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    name: data.titulo,
    headline: data.descricao,
    "@id":
      process.env.CLIENT_HOST +
      "/artigos/" +
      encodeURI(params.categoria) +
      "/artigo/" +
      encodeURI(params.article),
    url:
      process.env.CLIENT_HOST +
      "/artigos/" +
      encodeURI(params.categoria) +
      "/artigo/" +
      encodeURI(params.article),
    description: data.descricao,
    image: [process.env.API_HOST + data.imagem],
    datePublished: data.created_at,
    dateModified: data.updated_at,
    author: [
      {
        "@type": "Person",
        name: data.autor,
      },
    ],
    // aggregateRating: {
    //   "@type": "AggregateRating",
    //   itemReviewed: {
    //     "@type": "CreativeWorkSeries",
    //     name: data.titulo,
    //     headline: data.titulo,
    //     description: data.descricao,
    //     image: [process.env.API_HOST + data.imagem],
    //   },
    //   ratingValue: data.rating.value,
    //   ratingCount: data.rating.count,
    // },
  };

  return (
    <div className="sm:mt-20">
      <div className="w-full sm:w-8/12 mx-auto sm:h-fit overflow-y-hidden sm:pt-10">
        <Image
          // src={process.env.API_HOST + data.imagem}
          src={process.env.API_HOST_CLIENT + data.imagem}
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
        <RenderDoc data={data.conteudo} />
      </div>
      <div className="w-10/12 mx-auto">
        <p className="font-noto_sans text-neutral-700 text-end">
          Publicado em: {data.created_at.split("T")[0]}
        </p>
        <p className="font-noto_sans text-neutral-700 text-end">
          Última modificação: {data.updated_at.split("T")[0]}
        </p>
      </div>
      {/* <div className="w-11/12 sm:w-10/12 flex justify-end my-2">
        <Rating article={data.id} rating={data.rating} />
      </div> */}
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
