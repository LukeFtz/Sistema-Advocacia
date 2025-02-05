"use client";
import {
  btnClickComponent,
  btnLinkComponent,
  btnSubmitComponent,
  buttonPaginationNavigationType,
} from "@/utilities/types";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import React from "react";

const SelectButton: React.FC<btnClickComponent> = ({ valid, setClick }) => {
  const handleClick = () => {
    setClick(true);
  };

  return (
    <button
      onClick={handleClick}
      type="button"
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

export const SelectBtn: React.FC<btnLinkComponent> = ({ link, valid }) => {
  return (
    <Link
      href={link}
      type="button"
      className={
        valid
          ? "w-40 h-11 flex justify-center items-center border border-white hover:border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-white hover:text-white"
          : "pointer-events-none w-40 h-11 flex justify-center items-center border border-neutral-500 transition-colors rounded-lg text-lg font-noto_sans text-neutral-500"
      }
    >
      Selecionar
    </Link>
  );
};

export const SelectBtnBorder: React.FC<btnLinkComponent> = ({
  link,
  valid,
}) => {
  return (
    <Link
      href={link}
      type="button"
      className={
        valid
          ? "w-40 h-11 flex justify-center items-center border border-custom-orange hover:border-custom-orange hover:bg-custom-orange transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
          : "pointer-events-none w-40 h-11 flex justify-center items-center border border-neutral-500 transition-colors rounded-lg text-lg font-noto_sans text-neutral-500"
      }
    >
      Selecionar
    </Link>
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

export const ButtonPaginationNavigate: React.FC<
  buttonPaginationNavigationType
> = ({ able, text, setClick }) => {
  const clickEvent = () => {
    setClick(true);
  };

  return (
    <button
      type="button"
      className={
        able
          ? "w-full px-2 bg-custom-orange-btn text-center hover:bg-custom-orange hover:cursor-pointer transition-colors"
          : "w-full px-2 bg-disable text-center"
      }
      onClick={clickEvent}
    >
      <div
        className={
          able
            ? "py-3 px-2 text-center hover:text-white"
            : "py-3 px-2 text-white text-center"
        }
      >
        {text}
      </div>
    </button>
  );
};
