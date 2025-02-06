"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useState } from "react";
import { JSONContent } from "@tiptap/react";
import TextEditor from "@/root/src/components/texteditor/TextEditor";
import { useRouter } from "next/navigation";
import {
  categoryListItem,
  hiddenArtigoContent,
  hiddenSubcategoriaListReq,
} from "@/root/utilities/types";
import dropicon from "public/svg/dropicon.svg";
import Image from "next/image";
import {
  getHiddenSubcategoriaListClient,
  patchHiddenArtigo,
} from "@/root/utilities/functions/requests";

interface componentProps {
  hidden_article: number;
  hidden_category: number;
  data_props: hiddenArtigoContent;
}

const formData = new FormData();

const UpdateHiddenArticle: React.FC<componentProps> = ({
  hidden_category,
  hidden_article,
  data_props,
}) => {
  const router = useRouter();

  const [dataHiddenSubcategory, setDataHiddenSubcategory] =
    useState<hiddenSubcategoriaListReq | null>(null);
  const [titulo, setTitulo] = useState<string>(data_props.titulo);
  const [descricao, setDescricao] = useState<string>(data_props.descricao);
  const [imagePath, setImagePath] = useState<string | ArrayBuffer | null>(
    data_props.imagem
  );
  const [textContent, setTextContent] = useState<JSONContent | null>(
    data_props.conteudo
  );
  const [categoriaSelected, setCategoriaSelected] =
    useState<categoryListItem | null>(null);
  const [subcategoriaSelected, setSubcategoriaSelected] =
    useState<categoryListItem | null>({ id: data_props.categoria, nome: "" });
  const [toggleCategoriaList, setToggleCategoriaList] =
    useState<boolean>(false);

  const onImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files) {
      formData.set("imagem", e.currentTarget.files[0]);

      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImagePath(reader.result);
      });

      reader.readAsDataURL(e.currentTarget.files[0]);
    }
  };

  const selectCategoryItem = (item: categoryListItem) => {
    setCategoriaSelected(item);
  };

  const selectItem = (item: categoryListItem) => {
    setSubcategoriaSelected(item);
  };

  const toggleCategoria = () => {
    setToggleCategoriaList(!toggleCategoriaList);
  };

  const resetvalues = () => {
    setTitulo("");
    setDescricao("");
    setImagePath(null);
    setCategoriaSelected(null);
    setSubcategoriaSelected(null);
    setToggleCategoriaList(false);
    setTextContent({});
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data_props && titulo !== data_props.titulo) {
      formData.set("titulo", titulo);
    }
    if (data_props && descricao !== data_props.descricao) {
      formData.set("descricao", descricao);
    }
    if (data_props && textContent !== data_props.conteudo) {
      formData.set("conteudo", JSON.stringify(textContent));
    }
    if (
      data_props &&
      toggleCategoriaList &&
      subcategoriaSelected &&
      subcategoriaSelected.id !== data_props.categoria
    ) {
      formData.set("categoria", subcategoriaSelected.id + "");
    }

    const res = await patchHiddenArtigo(formData, hidden_article);

    if (res) {
      resetvalues();
      router.back();
    } else {
      resetvalues();
      router.back();
    }
  };

  const getHiddenSubCategoriaData = async () => {
    console.log(categoriaSelected);
    if (categoriaSelected) {
      const auxData = await getHiddenSubcategoriaListClient(
        categoriaSelected.id
      );

      if (auxData) {
        setDataHiddenSubcategory(auxData);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center">
      <form className="flex flex-col w-full" onSubmit={handleSubmit}>
        <div className="w-11/12 flex flex-col mx-auto gap-y-5">
          <div className="items-center gap-x-3 grid grid-cols-12 ">
            <label className="font-noto_sans text-end col-span-2">
              Título:
            </label>
            <div className="col-span-10">
              <Input
                setValue={setTitulo}
                name="titulo"
                value={titulo}
                lenght={200}
              />
            </div>
          </div>
          <div className="items-center gap-x-3 grid grid-cols-12 ">
            <label className="font-noto_sans text-end col-span-2">
              Descricao:
            </label>
            <div className="col-span-10">
              <Input
                setValue={setDescricao}
                name="descricao"
                value={descricao}
                lenght={300}
              />
            </div>
          </div>
          <div className="items-center gap-x-3 grid grid-cols-12">
            <label className="font-noto_sans text-end col-span-2">
              Imagem Principal:
            </label>
            <div className="col-span-10 flex gap-x-10 items-center">
              <input
                className="hidden"
                type="file"
                id="image_uploads_update_article"
                name="image_uploads_update_article"
                onChange={(e) => onImageChange(e)}
                accept="image/png, image/jpeg"
              />
              <label
                className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                        transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                htmlFor="image_uploads_update_article"
              >
                +
              </label>
              {imagePath && (
                <div className="">
                  <img
                    alt="preview image"
                    // @ts-expect-error
                    src={imagePath}
                    object-fit="contain"
                    className="h-52"
                  />
                </div>
              )}
            </div>
          </div>
          <div className="w-full">
            <div className="items-center gap-x-3 grid grid-cols-12">
              <label className="font-noto_sans text-end col-span-2">
                Trocar Subcategoria:
              </label>
              <div className="col-span-10">
                <button
                  type="button"
                  onClick={toggleCategoria}
                  className="w-10 h-10 flex items-center justify-center border border-transparent hover:border-custom-orange transition-colors rounded-lg"
                >
                  <div
                    className={
                      toggleCategoriaList
                        ? "w-4 mx-auto transition rotate-180"
                        : "w-4 mx-auto rotate-0"
                    }
                  >
                    <Image alt="dropicon" src={dropicon} object-fit="contain" />
                  </div>
                </button>
              </div>
            </div>
            {toggleCategoriaList && (
              <div className="border border-custom-orange max-h-50vh overflow-auto py-5 rounded-2xl my-3 flex flex-col gap-y-10">
                <div className="flex flex-col gap-y-2 bg-custom-orange/10 p-5 m-5 rounded-xl">
                  <label className="font-noto_sans text-custom-orange font-semibold">
                    Categoria:
                  </label>
                  <div className="grid grid-cols-3 gap-1 px-20">
                    {data_props &&
                      data_props.hidden_categories_list.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => selectCategoryItem(item)}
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
                  <div className="w-full flex justify-end mt-2">
                    <button
                      onClick={getHiddenSubCategoriaData}
                      type="button"
                      className="w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
                    >
                      Selecionar
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-y-2 bg-custom-orange/10 p-5 m-5 rounded-xl">
                  <label className="font-noto_sans text-custom-orange font-semibold">
                    Subcategoria:
                  </label>
                  <div className=" grid grid-cols-3 gap-1 px-20">
                    {dataHiddenSubcategory &&
                      dataHiddenSubcategory.fields.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => selectItem(item)}
                          className={
                            subcategoriaSelected?.id === item.id
                              ? "font-noto_sans py-2 h-full flex items-center bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                              : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                          }
                        >
                          {item.nome}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="w-11/12 mx-auto mt-10 mb-5">
          <p className="font-noto_sans text-center mb-2">Conteúdo:</p>
          <TextEditor
            setTextCont={setTextContent}
            content={textContent}
            allowed={true}
          />
        </div>
      </form>
    </div>
  );
};

export default UpdateHiddenArticle;
