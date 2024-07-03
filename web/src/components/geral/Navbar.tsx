// import "server-only";
import React from "react";
import { getNavbarData } from "../../../utilities/requests/layoutRequests";
import dynamic from "next/dynamic";
import NavBarContent from "./NavBarContent";

const Navbar: React.FC = async () => {
  const data = await getNavbarData();

  const DynamicNavbar = dynamic(() => import("./NavBarContent"), {
    loading: () => <p>Loading ...</p>,
  });

  return (
    <div className="w-screen top-0">
      asdasdsad
      {!data && <p>{data}</p>}
      {data && <NavBarContent artigo={data.artigo} atuacao={data.atuacao} />}
      {/* {data && <DynamicNavbar artigo={data.artigo} atuacao={data.atuacao} />} */}
    </div>
  );
};

export default Navbar;
