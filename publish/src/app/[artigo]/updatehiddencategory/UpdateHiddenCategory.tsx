"use client";
import React, { FormEvent, useEffect, useState } from "react";
import { Input } from "@/components/geral/Input";
import {
  getHiddenCategoriaItem,
  patchHiddenCategoria,
} from "@/utilities/functions/requests";
import { AtualizarButton } from "@/components/geral/Button";
import { useRouter } from "next/navigation";
import { hiddenCategoriaContent } from "@/root/utilities/types";

const formData = new FormData();

const UpdateCategory: React.FC<{ id: number }> = ({ id }) => {
  const [data, setData] = useState<hiddenCategoriaContent | null>(null);
  const [nome, setNome] = useState<string>("");
  const [sigla, setSigla] = useState<string>("");
  const router = useRouter();

  const getData = async () => {
    const auxData = await getHiddenCategoriaItem(id);
    if (auxData) {
      setData(auxData);
      setNome(auxData.nome);
      setSigla(auxData.sigla);
    }
  };

  const resetvalues = () => {
    setNome("");
    setSigla("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data && nome !== data.nome) {
      formData.set("nome", nome);
    }
    if (data && sigla !== data.sigla) {
      formData.set("sigla", sigla);
    }

    const res = await patchHiddenCategoria(formData, id);

    if (res) {
      resetvalues();
      router.back();
    } else {
      resetvalues();
      router.back();
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className=" overflow-hidden rounded-xl flex flex-col  py-2 mx-auto">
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
  );
};

export default UpdateCategory;
