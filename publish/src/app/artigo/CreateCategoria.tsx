"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useState } from "react";
import { postAtuacao, postCategoria } from "@/utilities/functions/requests";
import { categoriaListReq, createCategoriaComponent } from "@/utilities/types";
import { CreateButton } from "@/components/geral/Button";

const formData = new FormData();

const CreateCategoria: React.FC<createCategoriaComponent> = ({
  setCategoriaCreated,
  setModal,
}) => {
  const [nome, setNome] = useState<string>("");
  const [iconPath, setIconPath] = useState<string | ArrayBuffer | null>(null);

  const onImageIconChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files) {
      formData.append("icone", e.currentTarget.files[0]);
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
    formData.set("nome", nome);
    const res = await postCategoria(formData);

    if (res) {
      const auxData: categoriaListReq = {
        id: res.id,
        nome: res.nome,
        url: res.url,
        destaque_id: res.destaque_id,
      };
      setCategoriaCreated(auxData);
      resetvalues();
      setModal(false);
    } else {
      resetvalues();
      setModal(false);
    }
  };

  return (
    <div className="w-full h-full absolute backdrop-blur-sm bg-black-opacity  flex justify-center items-center">
      <div className="w-11/12 h-fit bg-white overflow-hidden rounded-xl flex flex-col  py-2">
        <div className="overflow-y-auto">
          <div className="w-full px-10 grid grid-cols-3 my-5">
            <div className="w-full"></div>
            <div>
              <p className="font-noto_sans text-center text-2xl text-neutral-600">
                Criar Categoria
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
                      id="icon_uploads"
                      name="icon_uploads"
                      onChange={(e) => onImageIconChange(e)}
                      accept=".svg"
                    />
                    <label
                      className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                    transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                      htmlFor="icon_uploads"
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
                  <CreateButton
                    valid={nome !== "" && iconPath ? true : false}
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

export default CreateCategoria;
