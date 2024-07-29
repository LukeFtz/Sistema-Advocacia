import React from "react";
import { signIn } from "@/root/auth";
import Image from "next/image";
import logo_page from "public/svg/logo_page.svg";
import {
  InputPasswordServer,
  InputServer,
} from "@/root/src/components/geral/Input";
import { SigninButton } from "@/root/src/components/geral/Button";

const SignIn: React.FC = async () => {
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
        action={async (formData) => {
          "use server";
          await signIn("credentials", formData);
        }}
      >
        <label className="flex items-center gap-x-5 justify-end w-full">
          Username
          {/* <input name="username" type="text" /> */}
          <InputServer name="username" />
        </label>
        <label className="flex items-center gap-x-5 justify-end w-full">
          Password
          {/* <input name="password" type="password" /> */}
          <InputPasswordServer name="password" />
        </label>
        <div className="mt-3 mx-auto">
          <SigninButton />
        </div>
      </form>
    </main>
  );
};

export default SignIn;
