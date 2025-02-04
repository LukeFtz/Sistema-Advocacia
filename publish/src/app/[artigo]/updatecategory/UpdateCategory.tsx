"use client";
import React, { FormEvent, useEffect, useState } from "react";
import { Input } from "@/components/geral/Input";
import {
  getCategoriaItem,
  patchCategoria,
  postCategoria,
} from "@/utilities/functions/requests";
import { CreateButton } from "@/components/geral/Button";
import { useRouter } from "next/navigation";
import { categoriaContent } from "@/root/utilities/types";

const formData = new FormData();

const UpdateCategory: React.FC<{ id: number }> = ({ id }) => {
  const [data, setData] = useState<categoriaContent | null>(null);
  const [nome, setNome] = useState<string>("");
  const [iconPath, setIconPath] = useState<string | ArrayBuffer | null>(null);
  const router = useRouter();

  const getData = async () => {
    const auxData = await getCategoriaItem(id);
    if (auxData) {
      setData(auxData);
      setNome(auxData.nome);
      setIconPath(auxData.icone);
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data && nome !== data.nome) {
      formData.set("nome", nome);
    }
    const res = await patchCategoria(formData, id);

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
                <CreateButton valid={nome !== "" && iconPath ? true : false} />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCategory;
