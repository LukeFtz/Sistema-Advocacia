"use server";
import { signIn } from "@/root/auth";
import { redirect } from "next/navigation";
import { LINK_AUTH_SIGNIN } from "../constants";
import { AuthError } from "@auth/core/errors";

export const handleSubmit = async (prevState: any, formData: FormData) => {
  // export const handleSubmit = async (username: string, password: string) => {
  // "use server";
  try {
    await signIn("credentials", formData);
    // await signIn("credentials", {
    //   username,
    //   password,
    // });
  } catch (e) {
    // const { name, type } = e as AuthError;
    console.log(e);
    return { message: "Erro de authenticação" };
    // return redirect("/");
  }
};
