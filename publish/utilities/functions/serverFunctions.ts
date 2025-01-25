"use server";
import { signIn, handlers } from "@/root/auth";
import { redirect, RedirectType } from "next/navigation";
import { LINK_AUTH_SIGNIN } from "../constants";
import { AuthError } from "@auth/core/errors";
import { isRedirectError } from "next/dist/client/components/redirect-error";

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
    if (isRedirectError(e)) {
      redirect("/");
    }
    return { message: "Erro de authenticação" };
    // return redirect("/");
  }
  // } finally {
  //   redirect("/");
  // }
};
