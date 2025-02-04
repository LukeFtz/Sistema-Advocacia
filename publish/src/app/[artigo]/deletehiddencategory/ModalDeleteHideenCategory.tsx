"use client";
import React from "react";
import { useRouter } from "next/navigation";

interface pageProps {
  children: React.ReactNode;
  name: string;
}

const ModalDeleteHiddenCategory = ({ children, name }: pageProps) => {
  const router = useRouter();
  return (
    <div className="fixed w-screen h-screen top-0 left-0 z-10">
      <div className="w-full h-full absolute backdrop-blur-sm bg-black-opacity flex flex-col items-center justify-center">
        <div className="w-11/12 h-fit bg-white">
          <div className="w-full px-10 grid grid-cols-6 my-5">
            <div className="w-full"></div>
            <div className="text-center col-span-4">
              <span className="font-noto_sans text-center text-2xl">
                Tem certeza que deseja excluir a categoria oculta:&nbsp;
              </span>
              <span className="font-noto_sans text-center text-2xl font-bold">
                {name}
              </span>
            </div>
            <div className="w-full flex justify-end">
              <button
                onClick={() => {
                  router.back();
                }}
                className="w-8 h-8 border border-red-600 hover:bg-red-600 transition-colors rounded-full text-red-600 hover:text-white"
              >
                X
              </button>
            </div>
          </div>
          <div className="w-full">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default ModalDeleteHiddenCategory;
