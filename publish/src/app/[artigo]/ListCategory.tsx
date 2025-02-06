"use client";
import { categoriaListReq } from "@/root/utilities/types";
import React, { useState } from "react";
import { SelectBtn } from "@/components/geral/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

interface componentProps {
  data: categoriaListReq[];
  role: ("Administrativo" | "Publicacao")[];
}

const ListCategory: React.FC<componentProps> = ({ data, role }) => {
  const [categoriaSelected, setCategoriaSelected] =
    useState<categoriaListReq | null>(null);

  const selectItem = (item: categoriaListReq) => {
    setCategoriaSelected(item);
  };

  return (
    <div className="w-full h-full">
      <div className="w-full bg-white p-5 rounded-3xl">
        <div className="py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1 overflow-y-hidden">
          {data &&
            data.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  categoriaSelected?.id === item.id
                    ? "font-noto_sans py-2 h-full flex items-center bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                    : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                }
              >
                {item.nome}
              </div>
            ))}
        </div>
      </div>
      <div className="w-full flex justify-between items-center ">
        {role.includes("Administrativo") ? (
          <div className="flex gap-x-3 items-center mt-10">
            <Link
              href={{
                pathname: "/artigo/deletecategory",
                query: {
                  artigo: categoriaSelected?.id,
                  name: categoriaSelected?.nome,
                },
              }}
              type="button"
              className={
                categoriaSelected &&
                categoriaSelected.nome !== "Destaques" &&
                categoriaSelected.nome !== "Gerais"
                  ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                  : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
              }
            >
              <FontAwesomeIcon icon={faTrash} />
            </Link>
            <p
              className={
                categoriaSelected &&
                categoriaSelected.nome !== "Destaques" &&
                categoriaSelected.nome !== "Gerais"
                  ? "font-noto_sans text-white"
                  : "font-noto_sans text-neutral-500"
              }
            >
              Excluir
            </p>
          </div>
        ) : (
          <div />
        )}
        <div className="flex gap-x-10 mt-10">
          <div className="flex gap-x-3 items-center">
            <Link
              href={{
                pathname: "/artigo/updatecategory",
                query: { artigo: categoriaSelected?.id },
              }}
              className={
                categoriaSelected &&
                categoriaSelected.nome !== "Destaques" &&
                categoriaSelected.nome !== "Gerais" &&
                (role.includes("Publicacao") || role.includes("Administrativo"))
                  ? "px-6 h-11 flex items-center hover:cursor-pointer border border-white hover:border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-white hover:text-white"
                  : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
              }
            >
              <FontAwesomeIcon icon={faPenToSquare} />
            </Link>
            <p
              className={
                categoriaSelected &&
                categoriaSelected.nome !== "Destaques" &&
                categoriaSelected.nome !== "Gerais" &&
                (role.includes("Publicacao") || role.includes("Administrativo"))
                  ? "font-noto_sans text-white"
                  : "font-noto_sans text-neutral-500"
              }
            >
              Editar
            </p>
          </div>
          <div>
            <SelectBtn
              valid={
                categoriaSelected &&
                (role.includes("Publicacao") || role.includes("Administrativo"))
                  ? true
                  : false
              }
              link={"/artigo/category/" + categoriaSelected?.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListCategory;
