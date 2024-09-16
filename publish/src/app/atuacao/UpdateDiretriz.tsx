"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { JSONContent } from "@tiptap/react";
import { getDiretrizItem, pathDiretriz } from "@/utilities/functions/requests";
import {
  atuacaoListItem,
  diretrizContent,
  diretrizListReq,
  updateDiretrizComponent,
} from "@/utilities/types";
import dropicon from "public/svg/dropicon.svg";
import Image from "next/image";

const TextEditor = dynamic(
  () => import("../../components/texteditor/TextEditor")
);
const formData = new FormData();

const UpdateDiretriz: React.FC<updateDiretrizComponent> = ({
  diretrizSelected,
  setDiretrizUpdated,
}) => {
  const [data, setData] = useState<diretrizContent | null>(null);
  const [nome, setNome] = useState<string>("");
  const [descricao, setDescricao] = useState<string>("");
  const [imagePath, setImagePath] = useState<string | ArrayBuffer | null>(null);
  const [textContent, setTextContent] = useState<JSONContent | null>(null);
  // const [allowed, setAllowed] = useState<boolean>(false);
  const [atuacaoSelected, setAtuacaoSelected] =
    useState<atuacaoListItem | null>(null);
  const [toggleAtuacaoList, setToggleAtuacaoList] = useState<boolean>(false);

  const getData = async () => {
    const auxData = await getDiretrizItem(diretrizSelected.id);
    // console.log(auxData);
    setData(auxData);
  };

  const defineData = () => {
    if (data) {
      setNome(data.nome);
      setDescricao(data.descricao);
      setImagePath(data.imagem);
      setTextContent(data.conteudo);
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

  const selectItem = (item: atuacaoListItem) => {
    setAtuacaoSelected(item);
  };

  const toggleAtuacao = () => {
    setToggleAtuacaoList(!toggleAtuacaoList);
  };

  const resetvalues = () => {
    setNome("");
    setDescricao("");
    setImagePath(null);
    setAtuacaoSelected(null);
    setToggleAtuacaoList(false);
    setTextContent({});
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data && nome !== data.nome) {
      formData.set("nome", nome);
    }
    if (data && descricao !== data.descricao) {
      formData.set("descricao", descricao);
    }
    if (data && textContent !== data.conteudo) {
      formData.set("conteudo", JSON.stringify(textContent));
    }

    if (toggleAtuacaoList && atuacaoSelected) {
      let atuacao = atuacaoSelected.id;
      formData.set("atuacao", String(atuacao));
    }

    const res = await pathDiretriz(formData, diretrizSelected.id);

    if (res) {
      const auxData: diretrizListReq = {
        id: res.id,
        nome: res.nome,
        url: res.url,
      };
      setDiretrizUpdated(auxData);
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
  }, [diretrizSelected]);

  // useEffect(() => {
  //   if (
  //     (data &&
  //       nome !== "" &&
  //       descricao !== "" &&
  //       imagePath &&
  //       (nome !== data.nome ||
  //         descricao !== data.descricao ||
  //         imagePath !== data.imagem)) ||
  //     (toggleAtuacaoList && atuacaoSelected)
  //   ) {
  //     setAllowed(true);
  //   } else {
  //     setAllowed(false);
  //   }
  // }, [nome, descricao, imagePath, data, toggleAtuacaoList, atuacaoSelected]);

  return (
    <div className="w-full h-full flex flex-col items-center">
      <div className="w-8/12 mx-auto">
        <p className="text-center text-xl font-bold mt-10 mb-5">
          Editar Diretriz: {data && data.nome}
        </p>
      </div>
      <form className="flex flex-col w-full" onSubmit={handleSubmit}>
        <div className="w-11/12 flex flex-col mx-auto gap-y-5">
          <div className="items-center gap-x-3 grid grid-cols-12 ">
            <label className="font-noto_sans text-end col-span-2">Nome:</label>
            <div className="col-span-10">
              <Input setValue={setNome} name="nome" value={nome} lenght={100} />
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
                id="image_uploads_update_guideline"
                name="image_uploads_update_guideline"
                onChange={(e) => onImageChange(e)}
                accept="image/png, image/jpeg"
              />
              <label
                className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                        transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                htmlFor="image_uploads_update_guideline"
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
                Trocar Categoria:
              </label>
              <div className="col-span-10">
                <button
                  type="button"
                  onClick={toggleAtuacao}
                  className="w-10 h-10 flex items-center justify-center border border-transparent hover:border-custom-orange transition-colors rounded-lg"
                >
                  <div
                    className={
                      toggleAtuacaoList
                        ? "w-4 mx-auto transition rotate-180"
                        : "w-4 mx-auto rotate-0"
                    }
                  >
                    <Image alt="dropicon" src={dropicon} object-fit="contain" />
                  </div>
                </button>
              </div>
            </div>
            {toggleAtuacaoList && (
              <div>
                <div className="border border-custom-orange max-h-96 overflow-auto py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
                  {data &&
                    data.atuacao_list.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => selectItem(item)}
                        className={
                          atuacaoSelected?.id === item.id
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

export default UpdateDiretriz;
