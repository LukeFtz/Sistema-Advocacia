import { auth } from "@/root/auth";
import React from "react";

// interface pageProps {
//   createhiddenarticle: React.ReactNode;
//   updatearticle: React.ReactNode;
//   deletearticle: React.ReactNode;
//   children: React.ReactNode;
// }

export default async function HeaderLayout({
  children,
}: // createhiddenarticle,
// updatearticle,
// deletearticle,
{
  // createhiddenarticle: React.ReactNode;
  // updatearticle: React.ReactNode;
  // deletearticle: React.ReactNode;
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) return <div />;

  return (
    <div lang="pt">
      {/* <div>{createhiddenarticle}</div>
      <div>{updatearticle}</div>
      <div>{deletearticle}</div> */}
      <main>{children}</main>
    </div>
  );
}
