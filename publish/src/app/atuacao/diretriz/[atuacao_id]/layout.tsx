import { auth } from "@/root/auth";
import React from "react";

// interface pageProps {
//   creatediretriz: React.ReactNode;
//   updatediretriz: React.ReactNode;
//   deletearticle: React.ReactNode;
//   children: React.ReactNode;
// }

export default async function HeaderLayout({
  children,
}: // creatediretriz,
// updatediretriz,
// deletearticle,
{
  // creatediretriz: React.ReactNode;
  // updatediretriz: React.ReactNode;
  // deletearticle: React.ReactNode;
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) return <div />;

  return (
    <div lang="pt">
      {/* <div>{creatediretriz}</div>
      <div>{updatediretriz}</div>
      <div>{deletearticle}</div> */}
      <main>{children}</main>
    </div>
  );
}
