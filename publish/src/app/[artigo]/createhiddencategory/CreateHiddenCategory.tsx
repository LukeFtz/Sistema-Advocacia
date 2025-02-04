"use client";
import React, { FormEvent, useState } from "react";
import { Input } from "@/components/geral/Input";
import { postHiddenCategoria } from "@/utilities/functions/requests";
import { CreateButton } from "@/components/geral/Button";
import { useRouter } from "next/navigation";

const formData = new FormData();

const CreateHiddenCategory: React.FC = () => {
  const [nome, setNome] = useState<string>("");
  const [sigla, setSigla] = useState<string>("");
  const router = useRouter();
  const resetvalues = () => {
    setNome("");
    setSigla("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    formData.set("nome", nome);
    if (sigla) {
      formData.set("sigla", sigla);
    }
    const res = await postHiddenCategoria(formData);

    if (res) {
      resetvalues();
      router.back();
    } else {
      resetvalues();
      router.back();
    }
  };

  return (
    <div className="w-11/12 h-fit bg-white overflow-hidden rounded-xl flex flex-col  py-2">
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
                <CreateButton valid={nome !== "" ? true : false} />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateHiddenCategory;
