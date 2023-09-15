import React from "react";
import predio from "public/geral/predio.png";
import Image from "next/image";

// import { Container } from './styles';

const InitialScreen: React.FC = () => {
  return (
    <div className="w-screen h-screen">
      <Image src={predio} alt="Predio" fill />
    </div>
  );
};

export default InitialScreen;
