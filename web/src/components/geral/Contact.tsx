"use client";
import React, { useEffect, useState } from "react";
import whatsapp from "public/svg/whatsapp.svg";
import Image from "next/image";
import { redirect } from "next/navigation";
import { RedirectType } from "next/dist/client/components/redirect";
import { CONTACT } from "@/utilities/constants";

const Contact: React.FC<{ background: boolean }> = ({ background }) => {
  const [name, setName] = useState<string>("");
  const [number, setNumber] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  const [whatsappMsg, setWhatsappMsg] = useState<string>("");
  const [allowMsg, setAllowMsg] = useState<boolean>(false);

  const updateName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nameStr = e.currentTarget.value;
    setName(nameStr);
  };

  const updateNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.currentTarget.value;
    // @ts-expect-error
    if (!isNaN(value.replace(" ", "").replace("-", ""))) {
      if (value.replace(" ", "").length === 3 && !value.includes(" ")) {
        const startValue = value.slice(0, 2);
        const endValue = value.slice(2);
        value = startValue + " " + endValue;
      }
      if (
        value.replace(" ", "").replace("-", "").length === 9 &&
        value.charAt(8) !== "-"
      ) {
        const startValue = value.slice(0, 8);
        const endValue = value.slice(8);
        value = startValue + "-" + endValue;
      }
      setNumber(value);
    }
  };

  const updateEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const emailStr = e.currentTarget.value;
    setEmail(emailStr);
  };

  const updateMsg = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const msgStr = e.currentTarget.value;
    setMsg(msgStr);
  };

  const sendWhatsappMsg = () => {
    // console.log("*");
    if (
      name.length > 0 &&
      number.length === 13 &&
      email.length > 0 &&
      email.includes("@") &&
      email.includes(".") &&
      msg.length > 0
    ) {
      const text =
        "Me chamo " +
        name +
        ", número: " +
        number +
        ", e-mail: " +
        email +
        ". " +
        msg;
      setWhatsappMsg(text);
      setAllowMsg(true);
      // window.open("https://wa.me/5561999562266?text=" + text, "_blank");
    } else {
      setAllowMsg(false);
      setWhatsappMsg("");
    }
  };

  useEffect(() => {
    sendWhatsappMsg();
  }, [name, number, email, msg]);

  if (background) {
    return (
      <div className="w-full p-2 xl:p-5">
        <div className="flex flex-row justify-center mt-5 sm:mt-2 lg:mt-5">
          <div className="basis-12 lg:basis-1/5 my-auto flex justify-center">
            <Image src={whatsapp} alt="whatsapp icone" />
          </div>
          <div className="basis-9/12">
            <p className="font-playfair text-white text-xl lg:text-2xl 2xl:text-3xl text-center">
              Converse Agora Com Um Advogado Especialista
            </p>
          </div>
        </div>
        <div className="m-2 mt-5 sm:mt-4 lg:mt-5 xl:mt-14">
          <input
            className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
            placeholder="Nome Completo"
            value={name}
            onChange={(e) => updateName(e)}
            required
          />
        </div>
        <div className="m-2">
          <input
            className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
            placeholder="Numero: (xx) xxxxxx-xxxx"
            type="tel"
            value={number}
            pattern="[0-9]{2}-[0-9]{5}-[0-9]{4}"
            maxLength={13}
            onChange={(e) => updateNumber(e)}
            required
          />
        </div>
        <div className="m-2  ">
          <input
            className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
            placeholder="Email: exemplo@exemplo.com"
            type="email"
            value={email}
            onChange={(e) => updateEmail(e)}
            required
          />
        </div>
        <div className="m-2 ">
          <textarea
            className="w-full  py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base h-32 sm:h-24 lg:h-32 xl:h-40"
            placeholder="menssagem"
            value={msg}
            onChange={(e) => updateMsg(e)}
            required
          />
        </div>
        <div className="m-2 flex justify-center bg-transparent">
          <a
            href={`https://wa.me/${CONTACT}?text=` + whatsappMsg}
            target="_blank"
            onClick={sendWhatsappMsg}
            className={
              allowMsg
                ? "sm:w-9/12 lg:w-1/2 xl:w-4/5 text-center p-3 px-5 bg-green-600/80 hover:bg-green-600 rounded-xl font-cinzel  xl:text-xl text-white transition-colors hover:cursor-pointer"
                : "pointer-events-none sm:w-9/12 lg:w-1/2 xl:w-4/5 text-center p-3 px-5 bg-black/70 rounded-xl font-cinzel sm:text-base xl:text-xl text-white transition-colors hover:cursor-pointer"
            }
          >
            Entar Em Contato
          </a>
          {/* <button
            onClick={sendWhatsappMsg}
            className="sm:w-9/12 lg:w-1/2 xl:w-4/5 text-center p-3 bg-green-600/80 hover:bg-green-600 rounded-xl
                      font-cinzel text-xl sm:text-base xl:text-xl text-white transition-colors hover:cursor-pointer"
          >
            Entar Em Contato
          </button> */}
        </div>
        {/* </div> */}
      </div>
    );
  }

  return (
    <div className="w-full p-2 xl:p-5 bg-gray-700 rounded-2xl">
      <div className="flex flex-row justify-center mt-5 sm:mt-2 lg:mt-5">
        <div className="basis-12 lg:basis-1/5 my-auto flex justify-center">
          <Image src={whatsapp} alt="whatsapp icone" />
        </div>
        <div className="basis-9/12">
          <p className="font-playfair text-white text-xl lg:text-2xl 2xl:text-3xl text-center">
            Converse Agora Com Um Advogado Especialista
          </p>
        </div>
      </div>
      <div className="m-2 mt-5 sm:mt-4 lg:mt-5 xl:mt-14">
        <input
          className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
          placeholder="Nome Completo"
          value={name}
          onChange={(e) => updateName(e)}
          required
        />
      </div>
      <div className="m-2">
        <input
          className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
          placeholder="Numero: (xx) xxxxxx-xxxx"
          type="tel"
          value={number}
          pattern="[0-9]{2}-[0-9]{5}-[0-9]{4}"
          maxLength={13}
          onChange={(e) => updateNumber(e)}
          required
        />
      </div>
      <div className="m-2  ">
        <input
          className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
          placeholder="Email: exemplo@exemplo.com"
          type="email"
          value={email}
          onChange={(e) => updateEmail(e)}
          required
        />
      </div>
      <div className="m-2 ">
        <textarea
          className="w-full  py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base h-32 sm:h-24 lg:h-32 xl:h-40"
          placeholder="menssagem"
          value={msg}
          onChange={(e) => updateMsg(e)}
          required
        />
      </div>
      <div className="m-2 flex justify-center">
        <button
          className="sm:w-9/12 lg:w-1/2 xl:w-4/5 text-center p-3 bg-green-600/80 hover:bg-green-600 rounded-xl
                    font-cinzel text-xl sm:text-base xl:text-xl text-white transition-colors hover:cursor-pointer"
        >
          Entar Em Contato
        </button>
      </div>
    </div>
  );
};

export default Contact;
