import "server-only";
import React from "react";
import { getAtuacoes } from "../../../utilities/requests/layoutRequests";
// const NavItems = createContext(null);

const Navbar: React.FC = async () => {
  // const navItems = useContext(NavItems);
  const data = await getAtuacoes();
  console.log("data");
  if (!data) {
    console.log(data);
    return <div />;
  }

  console.log(data);
  // useEffect(() => {
  //   console.log(process.env.API_HOST);
  //   if (!navItems) {
  //   }
  // }, []);

  return <div>asd{data[0].nome}</div>;
};

export default Navbar;
