"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { JSONContent } from "@tiptap/react";
import {
  getHiddenArtigoItem,
  getHiddenSubcategoriaList,
  patchHiddenArtigo,
} from "@/utilities/functions/requests";
import {
  categoryListItem,
  hiddenArtigoContent,
  hiddenArtigoListReq,
  updateHiddenArtigoComponent,
} from "@/utilities/types";
import dropicon from "public/svg/dropicon.svg";
import Image from "next/image";
import SelectButton from "../../components/geral/Button";
import TextEditor from "../../components/texteditor/TextEditor";

// const TextEditor = dynamic(
//   () => import("../../components/texteditor/TextEditor")
// );
const formData = new FormData();

const HiddenUpdateArtigo: React.FC<updateHiddenArtigoComponent> = ({
  hiddenArtigoSelected,
  setHiddenArtigoUpdated,
}) => {
  const [data, setData] = useState<hiddenArtigoContent | null>(null);
  const [titulo, setTitulo] = useState<string>("");
  const [descricao, setDescricao] = useState<string>("");
  const [imagePath, setImagePath] = useState<string | ArrayBuffer | null>(null);
  const [textContent, setTextContent] = useState<JSONContent | null>(null);
  const [allowed, setAllowed] = useState<boolean>(false);
  const [categoriaSelected, setCategoriaSelected] =
    useState<categoryListItem | null>(null);
  const [subcategoriaSelected, setSubcategoriaSelected] =
    useState<categoryListItem | null>(null);
  const [toggleCategoriaList, setToggleCategoriaList] =
    useState<boolean>(false);
  const [btnSelectCategory, setBtnSelectCategory] = useState<boolean>(false);

  const getData = async () => {
    const auxData = await getHiddenArtigoItem(hiddenArtigoSelected.id);
    setData(auxData);
    if (auxData) {
      setTitulo(auxData.titulo);
      setDescricao(auxData.descricao);
      setImagePath(auxData.imagem);
      setTextContent(auxData.conteudo);
      setCategoriaSelected(auxData.hidden_maincategory);
      setSubcategoriaSelected({ id: auxData.categoria, nome: "" });
    }
  };

  // const defineData = () => {
  //   if (data) {
  //     setTitulo(data.titulo);
  //     setDescricao(data.descricao);
  //     setImagePath(data.imagem);
  //     setTextContent(data.conteudo);
  //     setCategoriaSelected(data.hidden_maincategory);
  //   }
  // };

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
    if (data && titulo !== data.titulo) {
      formData.set("titulo", titulo);
    }
    if (data && descricao !== data.descricao) {
      formData.set("descricao", descricao);
    }
    if (data && textContent !== data.conteudo) {
      formData.set("conteudo", JSON.stringify(textContent));
    }
    if (
      data &&
      toggleCategoriaList &&
      subcategoriaSelected &&
      subcategoriaSelected.id !== data.categoria
    ) {
      formData.set("categoria", subcategoriaSelected.id + "");
    }

    const res = await patchHiddenArtigo(formData, hiddenArtigoSelected.id);

    if (res) {
      const auxData: hiddenArtigoListReq = {
        id: res.id,
        titulo: res.titulo,
        url: res.url,
        categoria: res.categoria,
      };
      setHiddenArtigoUpdated(auxData);
      resetvalues();
    } else {
      resetvalues();
    }
  };

  const getHiddenSubCategoriaData = async () => {
    if (categoriaSelected) {
      const auxData = await getHiddenSubcategoriaList(categoriaSelected.id);
      const auxPageData = data;
      if (auxData && auxPageData) {
        auxPageData.hidden_subcategories_list = auxData;
        setData(auxPageData);
      }
    }
    setBtnSelectCategory(false);
  };

  // useEffect(() => {
  //   defineData();
  // }, [data]);

  useEffect(() => {
    if (btnSelectCategory) {
      getHiddenSubCategoriaData();
    }
  }, [btnSelectCategory]);

  useEffect(() => {
    if (hiddenArtigoSelected) {
      getData();
    }
  }, [hiddenArtigoSelected]);

  // useEffect(() => {
  //   if (
  //     data &&
  //     titulo !== "" &&
  //     descricao !== "" &&
  //     imagePath &&
  //     (titulo !== data.titulo ||
  //       descricao !== data.descricao ||
  //       imagePath !== data.imagem ||
  //       destaque !== data.categoria.includes(data.destaque_id) ||
  //       (toggleCategoriaList && categoriaSelected))
  //   ) {
  //     setAllowed(true);
  //   } else {
  //     setAllowed(false);
  //   }
  // }, [
  //   titulo,
  //   descricao,
  //   imagePath,
  //   destaque,
  //   data,
  //   toggleCategoriaList,
  //   categoriaSelected,
  // ]);

  return (
    <div className="w-full h-full flex flex-col items-center">
      <div className="w-8/12 mx-auto">
        <p className="text-center text-xl font-bold mt-10 mb-5">
          Editar Artigo: {data && data.titulo}
        </p>
      </div>
      <p className="text-end w-full my-3 font-bold">
        Autor: {data && data.autor.first_name + " " + data.autor.last_name}
      </p>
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
                    {data &&
                      data.hidden_categories_list.map((item) => (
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
                    <SelectButton
                      valid={true}
                      setClick={setBtnSelectCategory}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-y-2 bg-custom-orange/10 p-5 m-5 rounded-xl">
                  <label className="font-noto_sans text-custom-orange font-semibold">
                    Subcategoria:
                  </label>
                  <div className=" grid grid-cols-3 gap-1 px-20">
                    {data &&
                      data.hidden_subcategories_list.map((item) => (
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
        <div className="w-full mt-10 mb-5">
          <p className="font-noto_sans text-center mb-2">Conteúdo:</p>
          <TextEditor
            setTextCont={setTextContent}
            content={textContent}
            allowed={true}
            // submit={false}
          />
        </div>
        {/* <button
          // onClick={sendData}
          type="submit"
          className="px-8 py-4 bg-custom-orange-btn hover:bg-custom-orange transition-colors hover:text-white"
        >
          Publicar
        </button> */}
      </form>
    </div>
  );
};

export default HiddenUpdateArtigo;
