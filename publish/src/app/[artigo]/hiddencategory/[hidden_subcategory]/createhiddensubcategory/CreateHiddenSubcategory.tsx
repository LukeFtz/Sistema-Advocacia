"use client";
import { Input } from "@/components/geral/Input";
import React, { FormEvent, useState } from "react";
import { postHiddenSubcategoria } from "@/utilities/functions/requests";
import { CreateButton } from "@/components/geral/Button";
import { useRouter } from "next/navigation";

interface componentProps {
  hiddenSubcategory: number;
}

const formData = new FormData();

const CreateHiddenSubcategory: React.FC<componentProps> = ({
  hiddenSubcategory,
}) => {
  const router = useRouter();
  const [nome, setNome] = useState<string>("");

  const resetvalues = () => {
    setNome("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    formData.set("nome", nome);
    formData.set("main_categoria", hiddenSubcategory + "");
    const res = await postHiddenSubcategoria(formData);

    if (res) {
      resetvalues();
      router.back();
    } else {
      resetvalues();
      router.back();
    }
  };

  return (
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
            <div className="w-full flex justify-end mb-5">
              <CreateButton valid={nome !== "" ? true : false} />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateHiddenSubcategory;
