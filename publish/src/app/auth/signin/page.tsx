import React from "react";
// import SigninForm from "./SigninForm";
import dynamic from "next/dynamic";

const SigninForm = dynamic(() => import("./SigninForm"));

const SignInPage: React.FC = async () => {
  return <SigninForm />;
};

export default SignInPage;
