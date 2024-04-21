import React from "react";
import { getArticlesMainPage } from "@/utilities/requests/layoutRequests";
import RenderHeader from "@/components/text/RenderHeader";
import RenderParagraph from "@/components/text/RenderParagraph";
import RenderImage from "@/components/text/RenderImage";
import RenderLink from "@/components/text/RenderLink";
import RenderCheackList from "@/components/text/RenderCheackList";
import Image from "next/image";
import ArticleCategoryList from "@/components/geral/ArticleCategoryList";

const Page: React.FC<{
  params: { article: string };
}> = async ({ params }) => {
  const data = await getArticlesMainPage(params.article);
  if (!data) return <div />;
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
      <div className="w-11/12 sm:w-7/12 mx-auto mb-5 ">
        <ArticleCategoryList data={data.categorias} />
      </div>
    </div>
  );
};

export default Page;
