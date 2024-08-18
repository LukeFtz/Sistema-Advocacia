"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useEffect, useState } from "react";
import {
  getCategoriaItem,
  patchCategoria,
} from "@/utilities/functions/requests";
import {
  categoriaContent,
  categoriaListReq,
  updateCategoriaComponent,
} from "@/utilities/types";
import { AtualizarButton } from "@/components/geral/Button";

const formData = new FormData();

const UpdateCategoria: React.FC<updateCategoriaComponent> = ({
  categoriaSelected,
  setCategoriaUpdated,
  setModal,
}) => {
  const [data, setData] = useState<categoriaContent | null>(null);
  const [nome, setNome] = useState<string>("");

  const [iconPath, setIconPath] = useState<string | ArrayBuffer | null>(null);

  const getData = async () => {
    const auxData = await getCategoriaItem(categoriaSelected.id);
    setData(auxData);
  };

  const defineData = () => {
    if (data) {
      setNome(data.nome);
      setIconPath(data.icone);
    }
  };

  const onImageIconChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files) {
      formData.set("icone", e.currentTarget.files[0]);
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setIconPath(reader.result);
      });

      reader.readAsDataURL(e.currentTarget.files[0]);
    }
  };

  const resetvalues = () => {
    setNome("");
    setIconPath(null);
  };

  const closeModal = () => {
    resetvalues();
    setModal(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data && nome !== data.nome) {
      formData.set("nome", nome);
    }
    const res = await patchCategoria(formData, categoriaSelected.id);
    if (res) {
      const auxData: categoriaListReq = {
        id: res.id,
        nome: res.nome,
        destaque_id: categoriaSelected.destaque_id,
        url: res.url,
      };
      setCategoriaUpdated(auxData);
      resetvalues();
      setModal(false);
    } else {
      resetvalues();
      setModal(false);
    }
  };

  useEffect(() => {
    defineData();
  }, [data]);

  useEffect(() => {
    getData();
  }, [categoriaSelected]);

  return (
    <div className="w-full h-full absolute backdrop-blur-sm bg-black-opacity  flex justify-center items-center">
      <div className="w-11/12 h-90vh bg-white overflow-hidden rounded-xl flex flex-col  py-2">
        <div className="overflow-y-auto">
          <div className="w-full px-10 grid grid-cols-3 my-5">
            <div className="w-full"></div>
            <div>
              <p className="font-noto_sans text-center text-2xl text-neutral-600">
                Atualizar Categoria: {data && data.nome}
              </p>
            </div>
            <div className="w-full flex justify-end">
              <button
                onClick={closeModal}
                className="w-8 h-8 border border-red-600 hover:bg-red-600 transition-colors rounded-full text-red-600 hover:text-white"
              >
                X
              </button>
            </div>
          </div>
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

                <div className="items-center gap-x-3 grid grid-cols-12">
                  <label className="font-noto_sans text-end col-span-2">
                    Icone:
                  </label>
                  <div className="col-span-10 flex gap-x-10 items-center">
                    <input
                      className="hidden"
                      type="file"
                      id="icon_uploads_update_article"
                      name="icon_uploads_update_article"
                      onChange={(e) => onImageIconChange(e)}
                      accept=".svg"
                    />
                    <label
                      className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                    transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                      htmlFor="icon_uploads_update_article"
                    >
                      +
                    </label>
                    {iconPath && (
                      <div className="">
                        <img
                          alt="preview image"
                          // @ts-expect-error
                          src={iconPath}
                          object-fit="contain"
                          className="h-32"
                        />
                      </div>
                    )}
                  </div>
                </div>
                <div className="w-full flex justify-end mb-5">
                  <AtualizarButton
                    valid={
                      data &&
                      nome !== "" &&
                      iconPath &&
                      (nome !== data.nome || iconPath !== data.icone)
                        ? true
                        : false
                    }
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateCategoria;
