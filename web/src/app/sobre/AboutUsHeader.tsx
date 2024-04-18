"use client";
import React, { useEffect, useRef } from "react";
import about_us_img from "public/geral/about_us.jpg";
import type { SVGProps } from "react";
import { animate, motion, useMotionValue, useScroll } from "framer-motion";
import Image from "next/image";

const DEFAULT_ROTATE = -150;
const TITLE_DEFAULT = -350;
const INITIAL_ORANGE_X = 48;
const INITIAL_ORANGE_Y = 30;
const INITIAL_BLUE_X = -48;
const INITIAL_BLUE_Y = -30;

const AboutUsHeader: React.FC = (props: SVGProps<SVGSVGElement>) => {
  const tittleValueX = useMotionValue<number>(TITLE_DEFAULT);
  const orangeX = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX1 = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX2 = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX3 = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX4 = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX5 = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX6 = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeY = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY1 = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY2 = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY3 = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY4 = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY5 = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY6 = useMotionValue<number>(INITIAL_ORANGE_Y);

  const blueX = useMotionValue<number>(INITIAL_BLUE_X);
  const blueX1 = useMotionValue<number>(INITIAL_BLUE_X);
  const blueX2 = useMotionValue<number>(INITIAL_BLUE_X);
  const blueX3 = useMotionValue<number>(INITIAL_BLUE_X);
  const blueY = useMotionValue<number>(INITIAL_BLUE_Y);
  const blueY1 = useMotionValue<number>(INITIAL_BLUE_Y);
  const blueY2 = useMotionValue<number>(INITIAL_BLUE_Y);
  const blueY3 = useMotionValue<number>(INITIAL_BLUE_Y);

  useEffect(() => {
    animate(orangeX, 0, {
      duration: 0.5,
    });
    animate(orangeY, 0, {
      duration: 0.5,
    });

    animate(orangeX1, 0, {
      duration: 0.5,
      delay: 0.5,
    });
    animate(orangeY1, 0, {
      duration: 0.5,
      delay: 0.5,
    });

    animate(orangeX2, 0, {
      duration: 0.5,
      delay: 1,
    });
    animate(orangeY2, 0, {
      duration: 0.5,
      delay: 1,
    });

    animate(orangeX3, 0, {
      duration: 0.5,
      delay: 0.75,
    });
    animate(orangeY3, 0, {
      duration: 0.5,
      delay: 0.75,
    });

    animate(orangeX4, 0, {
      duration: 0.5,
      delay: 1,
    });
    animate(orangeY4, 0, {
      duration: 0.5,
      delay: 1,
    });

    animate(orangeX5, 0, {
      duration: 0.5,
      delay: 1.5,
    });
    animate(orangeY5, 0, {
      duration: 0.5,
      delay: 1.5,
    });

    animate(orangeX6, 0, {
      duration: 0.5,
    });
    animate(orangeY6, 0, {
      duration: 0.5,
    });

    // ############################################ Blue ######################################
    animate(blueX, 0, {
      duration: 0.5,
    });
    animate(blueY, 0, {
      duration: 0.5,
    });

    animate(blueX1, 0, {
      duration: 0.5,
      delay: 0.5,
    });
    animate(blueY1, 0, {
      duration: 0.5,
      delay: 0.5,
    });

    animate(blueX2, 0, {
      duration: 0.5,
      delay: 0.75,
    });
    animate(blueY2, 0, {
      duration: 0.5,
      delay: 0.75,
    });

    animate(blueX3, 0, {
      duration: 0.5,
      delay: 1,
    });
    animate(blueY3, 0, {
      duration: 0.5,
      delay: 1,
    });
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden">
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{ x: tittleValueX, rotate: DEFAULT_ROTATE }}
          className="w-10/12 h-2/5 bg-dark-blue absolute rounded-full left-negative flex items-center justify-center mt-32 "
        >
          <h1 className="text-7xl me-64 text-center font-bebas_neue text-white rotate-150">
            Sobre Nós
          </h1>
        </motion.div>
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX,
            y: orangeY,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 mt-36"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX1,
            y: orangeY1,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-32 mt-100"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX2,
            y: orangeY2,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-110 mt-72"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: blueX,
            y: blueY,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-105 mt-32"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: blueX1,
            y: blueY1,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-120"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX3,
            y: orangeY3,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 ms-135 mt-20"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX4,
            y: orangeY4,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full right-0 mt-100 "
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: blueX2,
            y: blueY2,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full right-0 mt-105 me-80 "
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX5,
            y: orangeY5,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full right-0 mt-118 me-105 "
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: blueX3,
            y: blueY3,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full right-negative mt-40 ms-10"
        />
      </div>
      <div className="absolute w-screen h-screen">
        <motion.div
          style={{
            x: orangeX6,
            y: orangeY6,

            rotate: DEFAULT_ROTATE,
          }}
          className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full right-0 mt-96 me-32 "
        />
      </div>
      <motion.div className="w-10/12 h-55/100 overflow-hidden ps-10 absolute rounded-full right-negative-very-large flex items-end shadow-large rotate-134">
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
      <div className="w-10 h-110"></div>
    </div>
  );
};

export default AboutUsHeader;
