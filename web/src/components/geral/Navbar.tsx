// import "server-only";
import React from "react";
import { getAtuacoes } from "../../../utilities/requests/layoutRequests";
import dynamic from "next/dynamic";

const Navbar: React.FC = async () => {
  const data = await getAtuacoes();

  const DynamicNavbar = dynamic(() => import("./NavBarContent"), {
    loading: () => <p>Loading ...</p>,
  });

  if (!data) {
    return <div />;
  }

  return <DynamicNavbar data={data} />;
};

export default Navbar;
