"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { JSONContent } from "@tiptap/react";
import {
  getDiretrizItem,
  pathDiretriz,
  postDiretriz,
} from "@/utilities/functions/requests";
import {
  createDiretrizComponent,
  diretrizContent,
  diretrizListReq,
  updateDiretrizComponent,
} from "@/utilities/types";

const TextEditor = dynamic(
  () => import("../../components/texteditor/TextEditor")
);
const formData = new FormData();

const CreateDiretriz: React.FC<createDiretrizComponent> = ({
  atuacaoSelected,
  setDiretrizCreated,
}) => {
  const [nome, setNome] = useState<string>("");
  const [descricao, setDescricao] = useState<string>("");
  const [imagePath, setImagePath] = useState<string | ArrayBuffer | null>(null);
  const [textContent, setTextContent] = useState<JSONContent | null>(null);

  const onImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files) {
      formData.append("imagem", e.currentTarget.files[0]);

      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImagePath(reader.result);
      });

      reader.readAsDataURL(e.currentTarget.files[0]);
    }
  };

  const resetvalues = () => {
    setNome("");
    setDescricao("");
    setImagePath(null);
    setTextContent({});
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    formData.set("atuacao", atuacaoSelected.id + "");
    // if (nome !== "") {
    formData.set("nome", nome);
    // }
    // if (descricao !== "") {
    formData.set("descricao", nome);
    // }
    formData.set("conteudo", JSON.stringify(textContent));
    const res = await postDiretriz(formData);
    console.log(res);
    if (res) {
      const auxData: diretrizListReq = {
        id: res.id,
        nome: res.nome,
        url: res.url,
      };
      setDiretrizCreated(auxData);
      resetvalues();
    } else {
      resetvalues();
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center">
      <div className="w-8/12 mx-auto">
        <p className="text-center text-xl font-bold mt-10 mb-5">
          Criar Diretriz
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
              descricao:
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
                id="image_uploads"
                name="image_uploads"
                onChange={(e) => onImageChange(e)}
                accept="image/png, image/jpeg"
              />
              <label
                className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                        transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                htmlFor="image_uploads"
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
        </div>
        <div className="w-full mt-10 mb-5">
          <p className="font-noto_sans text-center mb-2">Conteúdo:</p>
          <TextEditor setTextCont={setTextContent} content={textContent} />
        </div>
      </form>
    </div>
  );
};

export default CreateDiretriz;
