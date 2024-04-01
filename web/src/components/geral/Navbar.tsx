// import "server-only";
import React from "react";
import { getNavbarData } from "../../../utilities/requests/layoutRequests";
import dynamic from "next/dynamic";

const Navbar: React.FC = async () => {
  const data = await getNavbarData();

  const DynamicNavbar = dynamic(() => import("./NavBarContent"), {
    loading: () => <p>Loading ...</p>,
  });

  if (!data) {
    return <div />;
  }

  return <DynamicNavbar artigo={data.artigo} atuacao={data.atuacao} />;
};

export default Navbar;
