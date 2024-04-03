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
      <motion.div
        style={{ x: tittleValueX, rotate: DEFAULT_ROTATE }}
        className="w-105rem h-28rem bg-dark-blue absolute rounded-full left-0 flex items-center justify-center mt-32"
      >
        <h1 className="text-7xl me-64 text-center font-bebas_neue text-white rotate-150">
          Sobre Nós
        </h1>
      </motion.div>
      <motion.div
        style={{ x: photoValueX, rotate: PHOTO_ROTATE }}
        className="w-97rem overflow-hidden ps-10 h-128 absolute rounded-full right-0 flex items-end"
      >
        <div className="absolute w-full">
          <Image
            src={about_us_img}
            alt=""
            className="rotate-134neg"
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
