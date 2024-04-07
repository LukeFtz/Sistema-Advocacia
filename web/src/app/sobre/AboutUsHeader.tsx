"use client";
import React, { useEffect } from "react";
import about_us_img from "public/geral/about_us.jpg";
import type { SVGProps } from "react";
import { motion, useMotionValue } from "framer-motion";
import Image from "next/image";

const PHOTO_DEFAULT_X = 300;
const PHOTO_ROTATE = 134;
const DEFAULT_ROTATE = -150;
const TITLE_DEFAULT = -350;

const AboutUsHeader: React.FC = (props: SVGProps<SVGSVGElement>) => {
  const photoValueX = useMotionValue<number>(PHOTO_DEFAULT_X);
  const tittleValueX = useMotionValue<number>(TITLE_DEFAULT);
  const tittleValueY = useMotionValue<number>(TITLE_DEFAULT);

  useEffect(() => {
    photoValueX.set(PHOTO_DEFAULT_X);
  }, []);

  return (
    <div className="w-screen h-screen overflow-x-hidden">
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ x: tittleValueX, rotate: DEFAULT_ROTATE }}
          className="w-10/12 h-2/5 bg-dark-blue absolute rounded-full left-0 flex items-center justify-center mt-32"
        >
          <h1 className="text-7xl me-64 text-center font-bebas_neue text-white rotate-150">
            Sobre Nós
          </h1>
        </motion.div>
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 mt-36"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-32 mt-100"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-32 mt-100"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-110 mt-72"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-105 mt-32"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-120"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ rotate: DEFAULT_ROTATE }}
          className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 ms-120"
        />
      </div>
      <motion.div
        style={{ x: photoValueX, rotate: PHOTO_ROTATE }}
        className="w-10/12 h-55/100 overflow-hidden ps-10 absolute rounded-full right-0 flex items-end shadow-large"
      >
        <div className="absolute w-full">
          <Image
            src={about_us_img}
            alt=""
            className="rotate-134neg pe-40"
            width={1200}
            height={800}
            sizes="100%"
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default AboutUsHeader;
