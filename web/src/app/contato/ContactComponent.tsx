"use client";
import React, { useEffect, useState } from "react";
import whatsapp from "public/svg/whatsappdark.svg";
import Image from "next/image";
import { CONTACT } from "@/utilities/constants";

const ContactComponent: React.FC = () => {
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

  return (
    <div className="w-full sm:mx-10 overflow-x-hidden">
      <div className="w-10/12 mx-auto sm:mx-0 mt-5 sm:mt-20 flex">
        <p className="font-bai_jamjuree sm:text-3xl text-center sm:text-start flex items-center">
          Fale conosco, retornaremos em até 24h{" "}
        </p>
        <div className="ms-5 w-10 sm:w-12">
          <Image src={whatsapp} alt="whatsapp icone" />
        </div>
      </div>
      <div className="w-full sm:w-10/12 mx-auto my-3 sm:my-10">
        <div className="flex flex-col sm:flex-row w-full items-center gap-x-5">
          <div className="flex flex-col w-11/12 sm:w-1/2 gap-y-3 sm:gap-y-2 mt-5">
            <div className="flex flex-col sm:flex-row w-full items-center gap-y-1 sm:gap-y-0 sm:gap-x-2">
              <p className="sm:w-3/12 font-bai_jamjuree text-center sm:text-end">
                Nome Completo:{" "}
              </p>
              <input
                className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base border border-custom-orange"
                placeholder="Nome Completo"
                value={name}
                onChange={(e) => updateName(e)}
                required
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-y-1 sm:gap-y-0 sm:gap-x-2">
              <p className="sm:w-3/12 font-bai_jamjuree text-center sm:text-end">
                Número:{" "}
              </p>
              <input
                className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base border border-custom-orange"
                placeholder="Numero: (xx) xxxxxx-xxxx"
                type="tel"
                value={number}
                pattern="[0-9]{2}-[0-9]{5}-[0-9]{4}"
                maxLength={13}
                onChange={(e) => updateNumber(e)}
                required
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-y-1 sm:gap-y-0 sm:gap-x-2">
              <p className="sm:w-3/12 font-bai_jamjuree text-center sm:text-end">
                E-mail:{" "}
              </p>
              <input
                className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base border border-custom-orange"
                placeholder="Email: exemplo@exemplo.com"
                type="email"
                value={email}
                onChange={(e) => updateEmail(e)}
                required
              />
            </div>
          </div>
          <div className="flex flex-col w-11/12 sm:w-1/2 mt-3 sm:mt-0">
            <p className="font-bai_jamjuree text-center w-full">Mensagem: </p>
            <textarea
              className="w-full  py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base h-32 sm:h-24 lg:h-32 xl:h-40 border border-custom-orange"
              placeholder="Mensagem"
              value={msg}
              onChange={(e) => updateMsg(e)}
              required
            />
          </div>
        </div>
        <div className="mt-5 sm:w-2/12 mx-auto flex justify-center bg-transparent">
          <a
            href={`https://wa.me/${CONTACT}?text=` + whatsappMsg}
            target="_blank"
            onClick={sendWhatsappMsg}
            className={
              allowMsg
                ? " text-center p-3 px-5 bg-custom-orange/80 hover:bg-custom-orange rounded-xl font-cinzel text-white transition-colors hover:cursor-pointer"
                : "pointer-events-none  text-center p-3 px-5 bg-black/70 rounded-xl font-cinzel  text-white transition-colors hover:cursor-pointer"
            }
          >
            Entar Em Contato
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactComponent;
