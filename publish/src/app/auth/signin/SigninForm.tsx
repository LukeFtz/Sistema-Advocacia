"use client";
import React, { ChangeEvent, useState } from "react";
// import { signIn } from "@/root/auth";
import Image from "next/image";
import logo_page from "public/svg/logo_page.svg";
import {
  InputClient,
  InputPasswordClient,
  // InputPasswordServer,
  // InputServer,
} from "@/root/src/components/geral/Input";
import { SigninButton } from "@/root/src/components/geral/Button";
// import { LINK_AUTH_SIGNIN } from "@/root/utilities/constants";
// import { redirect } from "next/navigation";
// import { signIn } from "@/root/auth";
import { handleSubmit } from "@/root/utilities/functions/serverFunctions";
import { useFormState } from "react-dom";
// import { signIn } from "next-auth/react";

const SigninForm: React.FC = () => {
  const [errorMessage, dispatch] = useFormState(handleSubmit, undefined);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUsername(e.currentTarget.value);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.currentTarget.value);
  };
  return (
    <main className="w-screen flex flex-col items-center mt-10 gap-y-10">
      <div className="w-10/12 flex flex-col items-center gap-y-5">
        <div className="w-1/6">
          <Image
            src={logo_page}
            alt={"Logo"}
            width={100}
            height={100}
            sizes="100%"
            style={{
              width: "100%",
              height: "auto",
            }}
            unoptimized
          />
        </div>
        <h1 className="font-noto_sans text-custom-orange text-center text-4xl">
          Login
        </h1>
      </div>
      <form
        className="flex flex-col w-1/4 gap-y-3"
        action={dispatch}
        // onSubmit={() => handleSubmit(username, password)}

        // action={async (formData) => {
        //   "use server";
        //   try {
        //     await signIn("credentials", formData);
        //   } catch {
        //     return redirect(LINK_AUTH_SIGNIN);
        //   }
        // }}
      >
        <label className="flex items-center gap-x-5 justify-end w-full">
          Username
          <InputClient
            name="username"
            value={username}
            handleChange={handleUsernameChange}
          />
        </label>
        <label className="flex items-center gap-x-5 justify-end w-full">
          Password
          {/* <InputPasswordServer name="password" /> */}
          <InputPasswordClient
            name="password"
            handleChange={handlePasswordChange}
            value={password}
          />
        </label>
        <p className="text-center text-red-600 font-noto_sans">
          {errorMessage && "* " + errorMessage.message}
        </p>
        <div className="mt-3 mx-auto">
          <SigninButton />
        </div>
      </form>
    </main>
  );
};

export default SigninForm;
