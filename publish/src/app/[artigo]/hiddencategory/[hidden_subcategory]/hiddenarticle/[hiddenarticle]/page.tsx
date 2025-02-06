import { auth } from "@/root/auth";
import { getHiddenArtigoList } from "@/root/utilities/functions/requests";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import ListHiddenArticles from "./ListHiddenArticles";

interface pageProps {
  params: Promise<{ hidden_subcategory: string; hiddenarticle: string }>;
}

const Page: React.FC<pageProps> = async ({ params }) => {
  const session = await auth();
  if (!session?.user) return <div />;
  const hidden_subcategory_id = (await params).hidden_subcategory;
  const hidden_article_id = (await params).hiddenarticle;
  console.log("****");
  console.log("hidden_subcategory_id:" + hidden_subcategory_id);
  console.log("hidden_article_id:" + hidden_article_id);

  const data = await getHiddenArtigoList(Number.parseInt(hidden_article_id));
  if (!data) notFound();

  return (
    <div className="my-10">
      <div className="mx-auto w-3/4 pt-5 pb-10 ">
        <div className="grid grid-cols-3 py-5">
          <div></div>
          <p className="text-3xl text-center">{data.hidden_category_name}</p>
          <div className="flex gap-x-3 items-center justify-self-end">
            <p className="font-noto_sans">Adicionar novo artigo</p>
            <Link
              href={
                "/artigo_oculto/hiddencategory/" +
                hidden_subcategory_id +
                "/hiddenarticle/" +
                hidden_article_id +
                "/createhiddenarticle"
              }
              scroll={true}
              className={
                session.user.role.includes("Publicacao") ||
                session.user.role.includes("Administrativo")
                  ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                  : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500 hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500 hover:text-white"
              }
            >
              +
            </Link>
          </div>
        </div>
        <div className="w-full">
          <ListHiddenArticles
            list={data.fields}
            role={session.user.role}
            hidden_article_id={Number(hidden_article_id)}
            id={Number.parseInt(hidden_subcategory_id)}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
