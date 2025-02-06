import { auth } from "@/root/auth";
import { getAtuacaoList } from "@/root/utilities/functions/requests";
import Link from "next/link";
import React from "react";
import { notFound } from "next/navigation";
import ListAreaAtuacao from "./ListAreaAtuacao";

// interface pageProps {
//   createatuacao: React.ReactNode;
//   updateatuacao: React.ReactNode;
//   deleteatuacao: React.ReactNode;
//   children: React.ReactNode;
//   params: Promise<{ artigo: string }>;
// }

export default async function HeaderLayout({
  children,
}: // params,
// createatuacao,
// updateatuacao,
// deleteatuacao,
{
  // createatuacao: React.ReactNode;
  // updateatuacao: React.ReactNode;
  // deleteatuacao: React.ReactNode;
  children: React.ReactNode;
  // params: Promise<{ artigo: string }>;
}) {
  const session = await auth();
  if (!session?.user) return <div />;
  // const artigo = (await params).artigo;
  const data = await getAtuacaoList();

  if (!data) notFound();

  return (
    <div lang="pt">
      <React.Fragment>
        <h1 className="text-center text-3xl font-noto_sans mt-10">
          Publicar Área de Atuação
        </h1>
      </React.Fragment>
      <div className="w-3/4 mx-auto mt-10 h-fit">
        <div className="bg-dark-blue rounded-3xl max-h-50vh px-10 pt-5 pb-10">
          <div className="grid grid-cols-3 py-5">
            <div></div>
            <p className="text-white text-3xl text-center">Área de Atuação</p>
            <div className="flex gap-x-3 items-center justify-self-end">
              <p className="font-noto_sans text-white">
                Adicionar Nova Área de Atuação
              </p>
              <Link
                href="/atuacao/createatuacao"
                className={
                  session.user.role.includes("Publicacao") ||
                  session.user.role.includes("Administrativo")
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-white hover:bg-white transition-colors rounded-lg font-bold text-xl font-noto_sans text-white hover:text-dark-blue"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500 hover:bg-white transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500 hover:text-white"
                }
              >
                +
              </Link>
            </div>
          </div>

          <ListAreaAtuacao data={data} role={session.user.role} />

          {/* {data && artigo === "artigo_oculto" && (
            <ListHiddenCategory
              data={data.hidden_category}
              role={session.user.role}
            />
          )} */}
        </div>
      </div>
      {/* <div>{createatuacao}</div>
      <div>{updateatuacao}</div>
      <div>{deleteatuacao}</div> */}
      <main>{children}</main>
    </div>
  );
}
