import { auth } from "@/root/auth";
import { getCategoriaList } from "@/root/utilities/functions/requests";
import Link from "next/link";
import React from "react";
import ListCategory from "./ListCategory";
import ListHiddenCategory from "./ListHiddenCategory";

// interface pageProps {
//   createcategory: React.ReactNode;
//   createhiddencategory: React.ReactNode;
//   updatecategory: React.ReactNode;
//   updatehiddencategory: React.ReactNode;
//   deletecategory: React.ReactNode;
//   deletehiddencategory: React.ReactNode;
//   children: React.ReactNode;
//   params: Promise<{ artigo: string }>;
// }

export default async function HeaderLayout({
  children,
  params,
}: // createcategory,
// createhiddencategory,
// updatecategory,
// updatehiddencategory,
// deletecategory,
// deletehiddencategory,
{
  children: React.ReactNode;
  params: Promise<{ artigo: string }>;
}) {
  const session = await auth();
  if (!session?.user) return <div />;
  const artigo = (await params).artigo;
  const data = await getCategoriaList();

  return (
    <div lang="pt">
      <React.Fragment>
        <h1 className="text-center text-3xl font-noto_sans mt-10">
          Publicar Artigos
        </h1>
      </React.Fragment>
      <div className="w-3/4 mx-auto mt-10 h-fit">
        <div className="w-3/4 mx-auto grid grid-cols-2 gap-x-1">
          <Link
            href={"/artigo"}
            className={
              artigo === "artigo"
                ? "text-center border border-b-0 py-5 rounded-t-3xl border-dark-blue bg-dark-blue text-white text-xl"
                : "text-center border border-b-0 py-5 rounded-t-3xl border-custom-orange text-xl text-custom-orange"
            }
          >
            Conteúdo Visível
          </Link>
          <Link
            href={"/artigo_oculto"}
            className={
              artigo === "artigo_oculto"
                ? "text-center border border-b-0 py-5 rounded-t-3xl border-dark-blue bg-dark-blue text-white text-xl"
                : "text-center border border-b-0 py-5 rounded-t-3xl border-custom-orange text-xl text-custom-orange"
            }
          >
            Conteúdo Oculto
          </Link>
        </div>
        <div className="bg-dark-blue rounded-3xl max-h-50vh px-10 pt-5 pb-10">
          <div className="grid grid-cols-3 py-5">
            <div></div>
            <p className="text-white text-3xl text-center">
              {artigo === "artigo" ? "Categoria" : "Categoria Oculta"}
            </p>
            <div className="flex gap-x-3 items-center justify-self-end">
              <p className="font-noto_sans text-white">
                {artigo === "artigo"
                  ? "Adicionar nova Categoria"
                  : "Adicionar nova Categoria Oculta"}
              </p>
              <Link
                href={
                  artigo === "artigo"
                    ? "/artigo/createcategory"
                    : "/artigo_oculto/createhiddencategory"
                }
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

          {data && artigo === "artigo" && (
            <ListCategory data={data.category} role={session.user.role} />
          )}
          {data && artigo === "artigo_oculto" && (
            <ListHiddenCategory
              data={data.hidden_category}
              role={session.user.role}
            />
          )}
        </div>
      </div>
      {/* <div>{createcategory}</div>
      <div>{createhiddencategory}</div>
      <div>{updatecategory}</div>
      <div>{updatehiddencategory}</div>
      <div>{deletecategory}</div>
      <div>{deletehiddencategory}</div> */}
      <main>{children}</main>
    </div>
  );
}
