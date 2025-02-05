import { auth } from "@/root/auth";
import { getCategoriaList } from "@/root/utilities/functions/requests";
import React from "react";

interface pageProps {
  createarticle: React.ReactNode;
  children: React.ReactNode;
}

export default async function HeaderLayout({
  children,
  createarticle,
}: pageProps) {
  const session = await auth();
  if (!session?.user) return <div />;
  const data = await getCategoriaList();

  return (
    <div lang="pt">
      <div>{createarticle}</div>
      <main>{children}</main>
    </div>
  );
}
