import { auth } from "@/root/auth";
import { getArtigoList } from "@/root/utilities/functions/requests";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import ListArticles from "./ListArticles";

interface pageProps {
  params: Promise<{ artigo: string; id: string }>;
}

const Page: React.FC<pageProps> = async ({ params }) => {
  const session = await auth();
  if (!session?.user) return <div />;
  const id = (await params).id;
  const data = await getArtigoList(Number.parseInt(id));
  if (!data) notFound();

  return (
    <div className="my-10">
      <div className="mx-auto w-3/4 pt-5 pb-10 ">
        <div className="grid grid-cols-3 py-5">
          <div></div>
          <p className="text-3xl text-center">{data.category_name}</p>
          <div className="flex gap-x-3 items-center justify-self-end">
            <p className="font-noto_sans">Adicionar novo artigo</p>
            <Link
              href={"/artigo/category/" + id + "/createarticle"}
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
          <ListArticles
            list={data.fields}
            role={session.user.role}
            id={Number.parseInt(id)}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
