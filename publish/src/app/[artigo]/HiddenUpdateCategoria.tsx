"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useEffect, useState } from "react";
import {
  getHiddenCategoriaItem,
  patchCategoria,
  patchHiddenCategoria,
} from "@/utilities/functions/requests";
import {
  hiddenCategoriaContent,
  hiddenCategoriaListReq,
  updateHiddenCategoriaComponent,
} from "@/utilities/types";
import { AtualizarButton } from "@/components/geral/Button";

const formData = new FormData();

const HiddenUpdateCategoria: React.FC<updateHiddenCategoriaComponent> = ({
  hiddenCategoriaSelected,
  setHiddenCategoriaUpdated,
  setModal,
}) => {
  const [data, setData] = useState<hiddenCategoriaContent | null>(null);
  const [nome, setNome] = useState<string>("");
  const [sigla, setSigla] = useState<string>("");

  const getData = async () => {
    const auxData = await getHiddenCategoriaItem(hiddenCategoriaSelected.id);
    setData(auxData);
  };

  const defineData = () => {
    if (data) {
      setNome(data.nome);
      setSigla(data.sigla);
    }
  };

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
    if (data && nome !== data.nome) {
      formData.set("nome", nome);
    }
    if (data && sigla !== data.sigla) {
      formData.set("sigla", sigla);
    }
    const res = await patchHiddenCategoria(
      formData,
      hiddenCategoriaSelected.id
    );
    if (res) {
      const auxData: hiddenCategoriaListReq = {
        id: res.id,
        nome: res.nome,
        sigla: res.sigla,
      };
      setHiddenCategoriaUpdated(auxData);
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
  }, [hiddenCategoriaSelected]);

  return (
    <div className="w-full h-full absolute backdrop-blur-sm bg-black-opacity  flex justify-center items-center">
      <div className="w-11/12 h-fit bg-white overflow-hidden rounded-xl flex flex-col  py-2">
        <div className="overflow-y-auto">
          <div className="w-full px-10 grid grid-cols-3 my-5">
            <div className="w-full"></div>
            <div>
              <p className="font-noto_sans text-center text-2xl text-neutral-600">
                Atualizar Categoria Oculta: {data && data.nome}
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
                  <AtualizarButton
                    valid={
                      data &&
                      nome !== "" &&
                      sigla !== "" &&
                      (nome !== data.nome || sigla !== data.sigla)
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

export default HiddenUpdateCategoria;
