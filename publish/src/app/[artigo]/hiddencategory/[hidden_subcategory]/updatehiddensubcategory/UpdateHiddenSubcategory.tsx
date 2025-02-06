"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useState } from "react";
import { patchHiddenSubcategoria } from "@/utilities/functions/requests";
import {
  hiddenSubcategoriaItem,
  hiddenSubcategoryItem,
} from "@/utilities/types";
import { AtualizarButton } from "@/components/geral/Button";
import Image from "next/image";
import dropicon from "public/svg/dropicon.svg";
import { useRouter } from "next/navigation";

interface componentProps {
  hidden_subcategory: number;
  hidden_subcategory_select: number;
  data: hiddenSubcategoriaItem;
}

const formData = new FormData();

const HiddenUpdateSubcategoria: React.FC<componentProps> = ({
  hidden_subcategory,
  hidden_subcategory_select,
  data,
}) => {
  const [nome, setNome] = useState<string>(data.nome);

  const router = useRouter();

  const [toggleHiddenCategoriaList, setToggleHiddenCategoriaList] =
    useState<boolean>(false);

  const [hiddenCategoriaSelected, setHiddenCategoriaSelected] =
    useState<hiddenSubcategoryItem | null>(null);

  const resetvalues = () => {
    setNome("");
    setToggleHiddenCategoriaList(false);
    setHiddenCategoriaSelected(null);
  };

  const toggleHiddenCategories = () => {
    setToggleHiddenCategoriaList(!toggleHiddenCategoriaList);
  };

  const selectItem = (item: hiddenSubcategoryItem) => {
    setHiddenCategoriaSelected(item);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data && nome !== data.nome) {
      formData.set("nome", nome);
    }
    if (
      data &&
      toggleHiddenCategoriaList &&
      hiddenCategoriaSelected &&
      hiddenCategoriaSelected.id !== hidden_subcategory
    ) {
      formData.set("main_categoria", hiddenCategoriaSelected.id + "");
    }
    const res = await patchHiddenSubcategoria(
      formData,
      hidden_subcategory_select
    );
    if (res) {
      resetvalues();
      router.back();
    } else {
      resetvalues();
      router.back();
    }
  };

  return (
    <div className="overflow-y-auto">
      <div className="w-11/12 mx-auto">
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="w-11/12 flex flex-col mx-auto gap-y-5">
            <div className="items-center gap-x-3 grid grid-cols-12 ">
              <label className="font-noto_sans text-end col-span-2">
                Nome:
              </label>
              <div className="col-span-10">
                <Input
                  setValue={setNome}
                  name="nome"
                  value={nome}
                  lenght={80}
                />
              </div>
            </div>

            <div className="w-full">
              <div className="items-center gap-x-3 grid grid-cols-12">
                <label className="font-noto_sans text-end col-span-2">
                  Trocar Categoria Oculta:
                </label>
                <div className="col-span-10">
                  <button
                    type="button"
                    onClick={toggleHiddenCategories}
                    className="w-10 h-10 flex items-center justify-center border border-transparent hover:border-custom-orange transition-colors rounded-lg"
                  >
                    <div
                      className={
                        toggleHiddenCategoriaList
                          ? "w-4 mx-auto transition rotate-180"
                          : "w-4 mx-auto rotate-0"
                      }
                    >
                      <Image
                        alt="dropicon"
                        src={dropicon}
                        object-fit="contain"
                      />
                    </div>
                  </button>
                </div>
              </div>
              {toggleHiddenCategoriaList && (
                <div>
                  <div className="border border-custom-orange max-h-96 overflow-auto py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
                    {data &&
                      data.hidden_categories_list.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => selectItem(item)}
                          className={
                            hiddenCategoriaSelected?.id === item.id
                              ? "font-noto_sans py-2 h-full flex items-center bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                              : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                          }
                        >
                          {item.nome}
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <div className="w-full flex justify-end mb-5">
              <AtualizarButton
                valid={
                  data &&
                  nome !== "" &&
                  (nome !== data.nome ||
                    (hiddenCategoriaSelected &&
                      data.main_categoria !== hiddenCategoriaSelected.id))
                    ? true
                    : false
                }
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HiddenUpdateSubcategoria;
