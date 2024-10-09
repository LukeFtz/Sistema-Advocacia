"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useState } from "react";
import { postHiddenCategoria } from "@/utilities/functions/requests";
import {
  createHiddenCategoriaComponent,
  hiddenCategoriaListReq,
} from "@/utilities/types";
import { CreateButton } from "@/components/geral/Button";

const formData = new FormData();

const CreateHiddenCategoria: React.FC<createHiddenCategoriaComponent> = ({
  setHiddenCategoriaCreated,
  setModal,
}) => {
  const [nome, setNome] = useState<string>("");
  const [sigla, setSigla] = useState<string>("");

  const resetvalues = () => {
    setNome("");
    setSigla("");
  };

  const closeModal = () => {
    resetvalues();
    setModal(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    formData.set("nome", nome);
    if (sigla) {
      formData.set("sigla", sigla);
    }
    const res = await postHiddenCategoria(formData);

    if (res) {
      const auxData: hiddenCategoriaListReq = {
        id: res.id,
        nome: res.nome,
        sigla: res.sigla,
      };
      setHiddenCategoriaCreated(auxData);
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
                Criar Categoria Oculta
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
                <div className="items-center gap-x-3 grid grid-cols-12 ">
                  <label className="font-noto_sans text-end col-span-2">
                    Sigla:
                  </label>
                  <div className="col-span-10">
                    <Input
                      setValue={setSigla}
                      name="sigla"
                      value={sigla}
                      lenght={5}
                    />
                  </div>
                </div>
                <div className="w-full flex justify-end mb-5">
                  <CreateButton valid={nome !== "" ? true : false} />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateHiddenCategoria;
