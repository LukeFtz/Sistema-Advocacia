import React from "react";
// import InitialScreenLabel from "./InitialScreenLabel";
import dynamic from "next/dynamic";
import Contact from "./Contact";
// import { Container } from './styles';

const InitialScreen: React.FC = () => {
  const Label = dynamic(() => import("./InitialScreenLabel"), {
    loading: () => <p>Loading...</p>,
  });

  return (
    <div className="w-full">
      <div className="w-full h-screen bg-home-bg overflow-y-hidden">
        <div className="w-full h-screen bg-black-opacity flex flex-row justify-center">
          {/* <div className="w-1/12"></div> */}
          <div className="w-1/3 h-3/4 grid content-center">
            <Label />
          </div>
          <div className="w-1/12"></div>

          <div className="w-1/3 h-auto backdrop-blur-sm backdrop-brightness-150 mb-5 mt-5 rounded-2xl">
            <Contact />
          </div>
        </div>
      </div>
      {/* <div className="">adsad</div> */}
    </div>
  );
};

export default InitialScreen;
