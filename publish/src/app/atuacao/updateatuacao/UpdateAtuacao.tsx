"use client";
import React, { FormEvent, useEffect, useState } from "react";
import { Input } from "@/components/geral/Input";
import { pathAtuacao } from "@/utilities/functions/requests";
import { JSONContent } from "@tiptap/react";
import { useRouter } from "next/navigation";
import { atuacaoContent } from "@/root/utilities/types";
import TextEditor from "@/root/src/components/texteditor/TextEditor";

const formData = new FormData();

const UpdateCategory: React.FC<{ id: number; data: atuacaoContent }> = ({
  id,
  data,
}) => {
  const router = useRouter();
  const [name, setName] = useState<string>(data.nome);
  const [imagePath, setImagePath] = useState<string | ArrayBuffer | null>(
    data.imagem
  );
  const [imageSecondPath, setImageSecondPath] = useState<
    string | ArrayBuffer | null
  >(data.imagem_page);
  const [iconPath, setIconPath] = useState<string | ArrayBuffer | null>(
    data.icone
  );
  const [textContent, setTextCont] = useState<JSONContent | null>(
    data.conteudo
  );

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

  const onImageSecondaryChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.currentTarget.files) {
      formData.set("imagem_page", e.currentTarget.files[0]);
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageSecondPath(reader.result);
      });

      reader.readAsDataURL(e.currentTarget.files[0]);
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
    setName("");
    setImagePath(null);
    setImageSecondPath(null);
    setIconPath(null);
    setTextCont(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data && name !== data.nome) {
      formData.set("nome", name);
    }
    if (data && textContent !== data.conteudo) {
      formData.set("conteudo", JSON.stringify(textContent));
    }
    const res = await pathAtuacao(formData, id);
    if (res) {
      // const auxData: atuacaoListReq = {
      //   id: res.id,
      //   nome: res.nome,
      //   url: res.url,
      // };
      // setAtuacaoUpdated(auxData);
      resetvalues();
      router.back();
      // setModal(false);
    } else {
      resetvalues();
      router.back();
      // setModal(false);
    }
  };

  return (
    <div className="w-11/12 h-90vh bg-white overflow-hidden rounded-xl flex flex-col  py-2">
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
                    setValue={setName}
                    name="nome"
                    value={name}
                    lenght={80}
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
                    id="image_uploads_update_acting_main"
                    name="image_uploads_update_acting_main"
                    onChange={(e) => onImageChange(e)}
                    accept="image/png, image/jpeg"
                  />
                  <label
                    className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                         transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    htmlFor="image_uploads_update_acting_main"
                  >
                    +
                  </label>
                  {imagePath && (
                    <div className="">
                      {process.env.NODE_ENV == "development" ? (
                        <img
                          // @ts-expect-error
                          src={imagePath.replace(
                            "http://api",
                            "http://localhost"
                          )}
                          alt="preview image"
                          object-fit="contain"
                          className="h-52"
                        />
                      ) : (
                        <img
                          alt="preview image"
                          // @ts-expect-error
                          src={imagePath}
                          object-fit="contain"
                          className="h-52"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="items-center gap-x-3 grid grid-cols-12">
                <label className="font-noto_sans text-end col-span-2">
                  Imagem Secundária:
                </label>
                <div className="col-span-10 flex gap-x-10 items-center">
                  <input
                    className="hidden"
                    type="file"
                    id="image_uploads_create_acting_main_secondary"
                    name="image_uploads_create_acting_main_secondary"
                    onChange={(e) => onImageSecondaryChange(e)}
                    accept="image/png, image/jpeg"
                  />
                  <label
                    className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                     transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    htmlFor="image_uploads_create_acting_main_secondary"
                  >
                    +
                  </label>
                  {imageSecondPath && (
                    <div className="">
                      {process.env.NODE_ENV == "development" ? (
                        <img
                          // @ts-expect-error
                          src={imageSecondPath.replace(
                            "http://api",
                            "http://localhost"
                          )}
                          alt="preview image"
                          object-fit="contain"
                          className="h-52"
                        />
                      ) : (
                        <img
                          alt="preview image"
                          // @ts-expect-error
                          src={imageSecondPath}
                          object-fit="contain"
                          className="h-52"
                        />
                      )}
                    </div>
                  )}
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
                    id="icon_uploads_update_action"
                    name="icon_uploads_update_action"
                    onChange={(e) => onImageIconChange(e)}
                    accept=".svg"
                  />
                  <label
                    className="px-4 h-9 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                     transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    htmlFor="icon_uploads_update_action"
                  >
                    +
                  </label>
                  {iconPath && (
                    <div className="">
                      {process.env.NODE_ENV == "development" ? (
                        <img
                          // @ts-expect-error
                          src={iconPath.replace(
                            "http://api",
                            "http://localhost"
                          )}
                          alt="preview image"
                          object-fit="contain"
                          className="h-52"
                        />
                      ) : (
                        <img
                          alt="preview image"
                          // @ts-expect-error
                          src={iconPath}
                          object-fit="contain"
                          className="h-32"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="w-full mt-10 mb-5">
              <p className="font-noto_sans text-center mb-2">Conteúdo:</p>
              <TextEditor
                setTextCont={setTextCont}
                content={textContent}
                allowed={true}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCategory;
