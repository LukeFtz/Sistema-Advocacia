// import "server-only";
import React from "react";
import { getNavbarData } from "../../../utilities/requests/layoutRequests";
import dynamic from "next/dynamic";

const Navbar: React.FC = async () => {
  const data = await getNavbarData();

  const DynamicNavbar = dynamic(() => import("./NavBarContent"), {
    loading: () => <p>Loading ...</p>,
  });

  return (
    <div className="w-screen top-0">
      asdasdsad
      {data && <DynamicNavbar artigo={data.artigo} atuacao={data.atuacao} />}
    </div>
  );
};

export default Navbar;
