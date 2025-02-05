import { auth } from "@/root/auth";
import React from "react";

interface pageProps {
  createarticle: React.ReactNode;
  updatearticle: React.ReactNode;
  children: React.ReactNode;
}

export default async function HeaderLayout({
  children,
  createarticle,
  updatearticle,
}: pageProps) {
  const session = await auth();
  if (!session?.user) return <div />;
  // const data = await getCategoriaList();

  return (
    <div lang="pt">
      <div>{createarticle}</div>
      <div>{updatearticle}</div>
      <main>{children}</main>
    </div>
  );
}
