"use client";
import { btnClickComponent, btnSubmitComponent } from "@/utilities/types";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const SelectButton: React.FC<btnClickComponent> = ({ valid, setClick }) => {
  const handleClick = () => {
    setClick(true);
  };

  return (
    <button
      onClick={handleClick}
      className={
        valid
          ? "w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
          : "pointer-events-none w-40 h-11 flex justify-center items-center border border-neutral-500 transition-colors rounded-lg text-lg font-noto_sans text-neutral-500"
      }
    >
      Selecionar
    </button>
  );
};

export const CreateButton: React.FC<btnSubmitComponent> = ({ valid }) => {
  return (
    <button
      type="submit"
      className={
        valid
          ? "w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
          : "pointer-events-none w-40 h-11 flex justify-center items-center border border-neutral-500 transition-colors rounded-lg text-lg font-noto_sans text-neutral-500"
      }
    >
      Criar
    </button>
  );
};

export const AtualizarButton: React.FC<btnSubmitComponent> = ({ valid }) => {
  return (
    <button
      type="submit"
      className={
        valid
          ? "w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
          : "pointer-events-none w-40 h-11 flex justify-center items-center border border-neutral-500 transition-colors rounded-lg text-lg font-noto_sans text-neutral-500"
      }
    >
      Atualizar
    </button>
  );
};

export const SigninButton: React.FC<{ pending: boolean }> = ({ pending }) => {
  return (
    <button
      type="submit"
      className={
        pending
          ? "pointer-events-none w-40 h-11 flex justify-center items-center border opacity-75 border-custom-orange-btn transition-colors rounded-lg text-lg font-noto_sans text-custom-orange-btn"
          : "w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
      }
    >
      Entrar
    </button>
  );
};

export const SignoutButton: React.FC = () => {
  return (
    <button
      type="submit"
      className="px-5 flex gap-x-2 h-11 justify-center items-center  hover:bg-custom-orange transition-colors 
       rounded-lg text-lg font-noto_sans text-white"
    >
      <p>Logout</p>
      <FontAwesomeIcon icon={faRightFromBracket} />
    </button>
  );
};

export default SelectButton;
