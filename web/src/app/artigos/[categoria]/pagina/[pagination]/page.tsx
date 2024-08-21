import React from "react";
import { getArtigosCategoryList } from "@/utilities/requests/layoutRequests";
import Image from "next/image";
import Pagination from "@/components/geral/Pagination";
import ArticleCategoryList from "@/components/geral/ArticleCategoryList";
import Link from "next/link";
import { Metadata, ResolvingMetadata } from "next";
import logo from "public/geral/logo.jpg";
import { notFound } from "next/navigation";

type Props = {
  params: { categoria: string; pagination: string };
};

export function generateMetadata({ params }: Props): Metadata {
  return {
    title: decodeURIComponent(params.categoria) + "-" + params.pagination,
    description: "Artigos sobre " + decodeURIComponent(params.categoria),
    openGraph: {
      images: logo.src,
      title: params.categoria + "-" + decodeURIComponent(params.pagination),
      description: "Artigos sobre " + decodeURIComponent(params.categoria),
    },
  };
}

const Page: React.FC<{
  params: { categoria: string; pagination: string };
}> = async ({ params }) => {
  let page: string = "";
  if (params.pagination) {
    page = params.pagination;
  } else {
    page = "1";
  }
  const data = await getArtigosCategoryList(params.categoria, page);
  if (!data) notFound();
  console.log(data);

  return (
    <div className="w-full sm:mt-20">
      <h1 className="w-full font-raleway text-center text-3xl my-5">Artigos</h1>
      <div className="w-20 h-20 mx-auto">
        <Image
          src={process.env.API_HOST_CLIENT + data.icone}
          alt={"Icone " + data.categoria}
          width={100}
          height={100}
          sizes="100vw"
          style={{
            width: "100%",
            height: "auto",
          }}
          unoptimized
          priority
        />
      </div>
      <h2 className="w-full font-raleway text-center text-3xl my-5">
        {data.categoria}
      </h2>
      <div className="w-11/12 sm:w-3/5 mx-auto">
        {data.artigos.length > 0 && (
          <Link
            href={`/artigos/${encodeURIComponent(
              params.categoria
            )}/artigo/${encodeURIComponent(data.artigos[0].titulo)}`}
          >
            <div className="shadow-card-options hover:scale-102 transition-transform">
              <div className="h-30h sm:h-128 overflow-y-hidden">
                <Image
                  // src={process.env.API_HOST + data.artigos[0].imagem}
                  src={process.env.API_HOST_CLIENT + data.artigos[0].imagem}
                  alt={"Imagem " + data.artigos[0].titulo}
                  width={100}
                  height={100}
                  sizes="100vw"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                  unoptimized
                />
              </div>
              <h2 className="font-playfair text-xl text-center mt-3">
                {data.artigos[0].titulo}
              </h2>
              <p className="font-raleway text-center mt-5 pb-3">Leia Sobre</p>
            </div>
          </Link>
        )}
        <div className="flex flex-col sm:flex-none sm:grid sm:grid-cols-3 my-5 gap-3">
          {data.artigos.length > 0 &&
            data.artigos.map((item, index) => {
              if (index !== 0) {
                return (
                  <Link
                    href={`/artigos/${encodeURIComponent(
                      params.categoria
                    )}/artigo/${encodeURIComponent(item.titulo)}`}
                    key={item.id}
                    className="flex sm:flex-col justify-center shadow-card-options hover:scale-102 transition-transform"
                  >
                    <div className="w-2/5 sm:w-full h-30 sm:h-56 overflow-y-hidden">
                      <Image
                        // src={process.env.API_HOST + item.imagem}
                        src={process.env.API_HOST_CLIENT + item.imagem}
                        alt={"Imagem " + item.titulo}
                        width={100}
                        height={100}
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "auto",
                        }}
                        unoptimized
                      />
                    </div>
                    <div className="w-3/5 sm:w-full flex flex-col justify-around">
                      <h2 className="font-playfair text-center mt-3">
                        {item.titulo}
                      </h2>
                      <p className="font-raleway text-center mt-5 pb-3">
                        Leia Sobre
                      </p>
                    </div>
                  </Link>
                );
              }
            })}
        </div>
        <div className="py-5">
          <Pagination
            paginacao={data.paginacao}
            path={"/artigos/pagina/" + params.categoria + "/"}
          />
        </div>
        <div className="mb-5">
          <ArticleCategoryList data={data.categoryList} />
        </div>
      </div>
    </div>
  );
};

export default Page;
