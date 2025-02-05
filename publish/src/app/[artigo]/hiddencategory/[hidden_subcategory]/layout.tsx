import { auth } from "@/root/auth";
import React from "react";

interface pageProps {
  createhiddensubcategory: React.ReactNode;
  updatehiddensubcategory: React.ReactNode;
  deletearticle: React.ReactNode;
  children: React.ReactNode;
}

export default async function HeaderLayout({
  children,
  createhiddensubcategory,
  updatehiddensubcategory,
  deletearticle,
}: pageProps) {
  const session = await auth();
  if (!session?.user) return <div />;

  return (
    <div lang="pt">
      <div>{createhiddensubcategory}</div>
      <div>{updatehiddensubcategory}</div>
      <div>{deletearticle}</div>
      <main>{children}</main>
    </div>
  );
}
