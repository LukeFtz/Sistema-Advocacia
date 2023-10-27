import * as React from "react";
import national from "public/svg/national.svg";
import nationalMobile from "public/svg/nationalMobile.svg";
import Image from "next/image";

function National() {
  return (
    <div className="w-full">
      {/* <div className="absolute z-10 text-white flex w-full h-2/5 sm:h-1/2 justify-end items-center">
        <div className="w-full sm:w-1/2 px-5 mt-10 lg:mt-0 2xl:mt-5">
          <p className="text-center text-sm md:text-lg xl:text-2xl font-raleway sm:mt-5">
            Atuamos em todo território Nacional
          </p>
          <p className="text-center text-xs xl:text-base font-raleway mt-3 xl:mt-10">
            Com a inserção do processo eletrônico aumentamos o nosso alcance, e
            apesar de estarmos situados em Brasília/DF, podemos auxiliá-lo em
            qualquer lugar do país com total facilidade.
          </p>
        </div>
      </div> */}

      <div className="invisible absolute sm:relative sm:visible">
        <Image
          src={national}
          alt="territorio nacial icone"
          sizes="100vw"
          // Make the image display full width
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>
      <div className="visible z-10 sm:hidden">
        <Image
          src={nationalMobile}
          alt="territorio nacial icone"
          sizes="100vw"
          // Make the image display full width
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>
    </div>
  );
}

export default National;
