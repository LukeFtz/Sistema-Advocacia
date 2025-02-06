// import React from "react";
// import dynamic from "next/dynamic";
// import { auth } from "@/root/auth";

// const PageContent = dynamic(() => import("./PageContent"));

// const Page: React.FC = async () => {
//   const session = await auth();

//   if (!session?.user) return <div />;
//   return (
//     <div className="w-screen">
//       <h1 className="text-center text-3xl font-noto_sans mt-10">
//         Publicar Área de Atuação
//       </h1>
//       <div>
//         <PageContent role={session.user.role} />
//       </div>
//     </div>
//   );
// };

// export default Page;

import React from "react";

const Page: React.FC = () => {
  return <div />;
};

export default Page;
