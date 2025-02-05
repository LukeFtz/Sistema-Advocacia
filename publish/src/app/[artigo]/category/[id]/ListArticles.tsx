"use client";
import { artigoListItem } from "@/root/utilities/types";
import React, { useState } from "react";
import { SelectBtnBorder } from "@/components/geral/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

interface componentProps {
  list: artigoListItem[];
  id: number;
  role: ("Administrativo" | "Publicacao")[];
}

const ListArticles: React.FC<componentProps> = ({ list, role, id }) => {
  const [articleSelected, setArticleSelected] = useState<artigoListItem | null>(
    null
  );

  const selectItem = (item: artigoListItem) => {
    setArticleSelected(item);
  };

  return (
    <div className="w-full h-full">
      <div className="w-full border-2 border-custom-orange py-5 px-2 rounded-3xl">
        <div className="py-5 px-1 rounded-2xl my-3 grid grid-cols-2 gap-1 overflow-y-hidden">
          {list &&
            list.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className="font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
              >
                <div className="grid grid-cols-12 w-full">
                  <div className="col-span-10 w-full">
                    <p>{item.titulo}</p>
                  </div>
                  {role.includes("Administrativo") ? (
                    <div className="flex items-center justify-center">
                      <Link
                        href={{
                          pathname: "/artigo/deletecategory",
                          query: {
                            artigo: articleSelected?.id,
                            name: articleSelected?.titulo,
                          },
                        }}
                        className="p-2 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-full font-bold text-xl font-noto_sans text-red-600 hover:text-white"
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
                        pathname: `/artigo/category/${id}/updatearticle`,
                        query: { article: item.id },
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
    </div>
  );
};

export default ListArticles;
