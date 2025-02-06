import { auth } from "@/root/auth";
import React from "react";
import {
  getArtigoList,
  getHiddenSubcategoriaList,
} from "@/root/utilities/functions/requests";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListHiddenSubcategory from "./ListHiddenSubcategory";

// interface pageProps {
//   params: Promise<{ artigo_oculto: string; hidden_subcategory: string }>;
//   createhiddensubcategory: React.ReactNode;
//   updatehiddensubcategory: React.ReactNode;
//   deletehiddensubcategory: React.ReactNode;
//   children: React.ReactNode;
// }

export default async function HeaderLayout({
  children,
  // createhiddensubcategory,
  // updatehiddensubcategory,
  // deletehiddensubcategory,
  params,
}: {
  params: Promise<{ artigo_oculto: string; hidden_subcategory: string }>;
  // createhiddensubcategory: React.ReactNode;
  // updatehiddensubcategory: React.ReactNode;
  // deletehiddensubcategory: React.ReactNode;
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) return <div />;
  const id = (await params).hidden_subcategory;
  const data = await getHiddenSubcategoriaList(Number.parseInt(id));
  if (!data) notFound();

  return (
    <div lang="pt">
      <div className="my-10">
        <div className="mx-auto w-3/4 pt-5 pb-10 ">
          <div className="grid grid-cols-3 py-5">
            <div></div>
            <p className="text-3xl text-center">{data.hidden_category_name}</p>
            <div className="flex gap-x-3 items-center justify-self-end">
              <p className="font-noto_sans">Adicionar novo estado</p>
              <Link
                href={
                  "/artigo_oculto/hiddencategory/" +
                  id +
                  "/createhiddensubcategory"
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
            <ListHiddenSubcategory
              list={data.fields}
              role={session.user.role}
              hidden_subcategory={Number.parseInt(id)}
            />
          </div>
        </div>
      </div>
      {/* <div>{createhiddensubcategory}</div>
      <div>{updatehiddensubcategory}</div>
      <div>{deletehiddensubcategory}</div> */}
      <main>{children}</main>
    </div>
  );
}
