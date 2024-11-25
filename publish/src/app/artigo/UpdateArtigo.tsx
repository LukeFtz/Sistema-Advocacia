"use client";
import { Checkbox, Input } from "@/components/geral/Input";
import React, { FormEvent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { JSONContent, useCurrentEditor } from "@tiptap/react";
import { getArtigoItem, patchArtigo } from "@/utilities/functions/requests";
import {
  artigoContent,
  artigoListReq,
  categoryListItem,
  updateArtigoComponent,
} from "@/utilities/types";
import dropicon from "public/svg/dropicon.svg";
import Image from "next/image";
import TextEditor from "../../components/texteditor/TextEditor";

// const TextEditor = dynamic(
//   () => import("../../components/texteditor/TextEditor")
// );
const formData = new FormData();

const UpdateArtigo: React.FC<updateArtigoComponent> = ({
  artigoSelected,
  setArtigoUpdated,
}) => {
  const [data, setData] = useState<artigoContent | null>(null);
  const [titulo, setTitulo] = useState<string>("");
  const [descricao, setDescricao] = useState<string>("");
  const [imagePath, setImagePath] = useState<string | ArrayBuffer | null>(null);
  const [destaque, setDestaque] = useState<boolean>(false);
  const [textContent, setTextContent] = useState<JSONContent | null>(null);
  const [allowed, setAllowed] = useState<boolean>(false);
  const [categoriaSelected, setCategoriaSelected] =
    useState<categoryListItem | null>(null);
  const [toggleCategoriaList, setToggleCategoriaList] =
    useState<boolean>(false);

  const getData = async () => {
    const auxData = await getArtigoItem(artigoSelected.id);
    setData(auxData);
  };

  const defineData = () => {
    if (data) {
      setTitulo(data.titulo);
      setDescricao(data.descricao);
      setImagePath(data.imagem);
      setTextContent(data.conteudo);
      if (data.categoria.includes(data.destaque_id)) {
        setDestaque(true);
      }
    }
  };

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

  const selectItem = (item: categoryListItem) => {
    setCategoriaSelected(item);
  };

  const toggleCategoria = () => {
    setToggleCategoriaList(!toggleCategoriaList);
  };

  const resetvalues = () => {
    setTitulo("");
    setDescricao("");
    setImagePath(null);
    setDestaque(false);
    setCategoriaSelected(null);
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
    if (data && destaque) {
      if (toggleCategoriaList && categoriaSelected) {
        let category = [data.destaque_id, categoriaSelected.id];
        formData.set("categoria", JSON.stringify(category));
      } else if (!data.categoria.includes(data.destaque_id)) {
        let category = data.categoria;
        category = [...category, data.destaque_id];
        formData.set("categoria", JSON.stringify(category));
      }
    } else if (data && !destaque) {
      if (toggleCategoriaList && categoriaSelected) {
        let category = [categoriaSelected.id];
        formData.set("categoria", JSON.stringify(category));
      } else if (data.categoria.includes(data.destaque_id)) {
        let category = data.categoria;
        const index = category.indexOf(data.destaque_id);
        category.splice(index, 1);
        formData.set("categoria", JSON.stringify(category));
      }
    }
    const res = await patchArtigo(formData, artigoSelected.id);

    if (res) {
      const auxData: artigoListReq = {
        id: res.id,
        titulo: res.titulo,
        url: res.url,
      };
      setArtigoUpdated(auxData);
      resetvalues();
    } else {
      resetvalues();
    }
  };

  useEffect(() => {
    defineData();
  }, [data]);

  useEffect(() => {
    getData();
  }, [artigoSelected]);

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
          <div className="items-center gap-x-3 grid grid-cols-12">
            <label className="font-noto_sans text-end col-span-2">
              Destaque:
            </label>
            <div className="col-span-10">
              <Checkbox setValue={setDestaque} value={destaque} />
            </div>
          </div>
          <div className="w-full">
            <div className="items-center gap-x-3 grid grid-cols-12">
              <label className="font-noto_sans text-end col-span-2">
                Trocar Categoria:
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
              <div>
                <div className="border border-custom-orange max-h-96 overflow-auto py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
                  {data &&
                    data.categories_list.map((item) => (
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
            )}
          </div>
        </div>
        <div className="w-full mt-10 mb-5">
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

export default UpdateArtigo;
