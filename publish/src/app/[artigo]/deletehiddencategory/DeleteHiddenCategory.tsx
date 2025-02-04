"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { hiddenDeleteCategoriaItem } from "@/root/utilities/functions/requests";

const DeleteHiddenCategory: React.FC<{ id: number }> = async ({ id }) => {
  const router = useRouter();

  const deleteItem = async () => {
    const auxData = await hiddenDeleteCategoriaItem(id);
    if (auxData) {
      router.back();
    }
  };

  return (
    <div className="w-7/12 mx-auto bg-white overflow-hidden rounded-xl flex flex-col  py-2 gap-y-10">
      <div className="flex w-11/12 mx-auto justify-between px-20 mb-5">
        <button
          onClick={() => {
            router.back();
          }}
          type="button"
          className="w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange
             transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
        >
          Não
        </button>
        <button
          onClick={deleteItem}
          type="button"
          className="w-40 h-11 flex justify-center items-center border border-red-600 hover:bg-red-600
             transition-colors rounded-lg text-lg font-noto_sans text-red-600 hover:text-white"
        >
          Sim
        </button>
      </div>
    </div>
  );
};

export default DeleteHiddenCategory;
