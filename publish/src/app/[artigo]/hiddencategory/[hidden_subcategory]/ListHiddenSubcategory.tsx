"use client";
import { hiddenSubcategoryItem } from "@/root/utilities/types";
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { SelectBtnBorder } from "@/root/src/components/geral/Button";
import { useRouter } from "next/navigation";

interface componentProps {
  list: hiddenSubcategoryItem[];
  hidden_subcategory: number;
  role: ("Administrativo" | "Publicacao")[];
}

const ListHiddenSubcategory: React.FC<componentProps> = ({
  list,
  role,
  hidden_subcategory,
}) => {
  const [hiddenSubcategoriaSelected, setHiddenSubcategoriaSelected] =
    useState<hiddenSubcategoryItem | null>(null);

  const selectItem = (item: hiddenSubcategoryItem) => {
    setHiddenSubcategoriaSelected(item);
  };

  return (
    <div className="w-full h-full">
      <div className="w-full border-2 border-custom-orange py-5 px-2 rounded-3xl">
        <div className="py-5 px-1 rounded-2xl my-3 grid grid-cols-2 gap-1 overflow-y-hidden">
          {list &&
            list.map((item) => (
              <div
                key={item.id}
                className={
                  hiddenSubcategoriaSelected?.id === item.id
                    ? "font-noto_sans py-2 h-full flex items-center text-white bg-custom-orange hover:bg-custom-orange hover:text-white ps-5 transition-colors"
                    : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 transition-colors"
                }
              >
                <div className="grid grid-cols-12 w-full">
                  <div
                    onClick={() => selectItem(item)}
                    className="col-span-10 w-full flex items-center hover:cursor-pointer"
                  >
                    <p>{item.nome}</p>
                  </div>
                  {role.includes("Administrativo") ? (
                    <div className="flex items-center justify-center">
                      <Link
                        href={{
                          pathname: `/artigo_oculto/hiddencategory/${hidden_subcategory}/deletehiddensubcategory`,
                          query: {
                            hiddensubcategory: item.id,
                            name: item.nome,
                          },
                        }}
                        className={
                          item.id !== 1
                            ? "p-2 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-full font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                            : "pointer-events-none p-2 flex items-center hover:cursor-pointer border border-neutral-500 hover:bg-neutral-500 transition-colors rounded-full font-bold text-xl font-noto_sans text-neutral-500 hover:text-white"
                        }
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </Link>
                    </div>
                  ) : (
                    <div />
                  )}
                  <div className="flex items-center justify-cente">
                    <Link
                      href={{
                        pathname: `/artigo_oculto/hiddencategory/${hidden_subcategory}/updatehiddensubcategory`,
                        query: { hidden_subcategory_select: item.id },
                      }}
                      className="p-2 flex items-center hover:cursor-pointer border border-dark-blue hover:border-white hover:bg-white transition-colors rounded-full font-bold text-xl font-noto_sans text-dark-blue hover:text-custom-orange"
                    >
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      <div className="w-full flex justify-end mt-5">
        <SelectBtnBorder
          link={`/artigo_oculto/hiddencategory/${hidden_subcategory}/hiddenarticle/${hiddenSubcategoriaSelected?.id}`}
          valid={!!hiddenSubcategoriaSelected}
        />
      </div>
    </div>
  );
};

export default ListHiddenSubcategory;
