import { auth } from "@/root/auth";
import React from "react";

// interface pageProps {
//   createarticle: React.ReactNode;
//   updatearticle: React.ReactNode;
//   deletearticle: React.ReactNode;
//   children: React.ReactNode;
// }

export default async function HeaderLayout({
  children,
}: // createarticle,
// updatearticle,
// deletearticle,
{
  // createarticle: React.ReactNode;
  // updatearticle: React.ReactNode;
  // deletearticle: React.ReactNode;
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) return <div />;

  return (
    <div lang="pt">
      {/* <div>{createarticle}</div>
      <div>{updatearticle}</div>
      <div>{deletearticle}</div> */}
      <main>{children}</main>
    </div>
  );
}
