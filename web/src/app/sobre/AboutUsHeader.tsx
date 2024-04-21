"use client";
import React, { useEffect, useRef } from "react";
import about_us_img from "public/geral/about_us.jpg";
import type { SVGProps } from "react";
import { animate, motion, useMotionValue, useScroll } from "framer-motion";
import Image from "next/image";

const DEFAULT_ROTATE = -150;
const TITLE_DEFAULT = -350;
const INITIAL_ORANGE_X = 122.88;
const INITIAL_ORANGE_Y = 96;
// x={59.29}
// y={76}
1.28;
const INITIAL_ORANGE_X_FINAL = 59.29;
const INITIAL_ORANGE_Y_FINAL = 76;
const INITIAL_BLUE_X = -48;
const INITIAL_BLUE_Y = -30;

const DEFAULT_ROTATE_MOBILE = -25;
const TITLE_DEFAULT_MOBILE = -350;
const INITIAL_ORANGE_X_MOBILE = 48;
const INITIAL_ORANGE_Y_MOBILE = 30;
const INITIAL_BLUE_X_MOBILE = -48;
const INITIAL_BLUE_Y_MOBILE = -30;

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

  const orangeX_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX1_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX2_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX3_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX4_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX5_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeX6_mobile = useMotionValue<number>(INITIAL_ORANGE_X);
  const orangeY_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY1_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY2_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY3_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY4_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY5_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);
  const orangeY6_mobile = useMotionValue<number>(INITIAL_ORANGE_Y);

  const blueX_mobile = useMotionValue<number>(INITIAL_BLUE_X);
  const blueX1_mobile = useMotionValue<number>(INITIAL_BLUE_X);
  const blueX2_mobile = useMotionValue<number>(INITIAL_BLUE_X);
  const blueX3_mobile = useMotionValue<number>(INITIAL_BLUE_X);
  const blueY_mobile = useMotionValue<number>(INITIAL_BLUE_Y);
  const blueY1_mobile = useMotionValue<number>(INITIAL_BLUE_Y);
  const blueY2_mobile = useMotionValue<number>(INITIAL_BLUE_Y);
  const blueY3_mobile = useMotionValue<number>(INITIAL_BLUE_Y);

  useEffect(() => {
    animate(orangeX, INITIAL_ORANGE_X_FINAL, {
      duration: 0.5,
    });
    animate(orangeY, INITIAL_ORANGE_Y_FINAL, {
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
    <div className="relative w-screen h-screen overflow-hidden">
      <div className="absolute w-screen h-screen">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          // width={1728}
          // height={948}
          viewBox="0 0 1728 948"
          fill="none"
        >
          <mask
            id="a"
            width={1728}
            height={948}
            x={0}
            y={0}
            maskUnits="userSpaceOnUse"
            style={{
              maskType: "alpha",
            }}
          >
            <path fill="#D9D9D9" d="M0 0h1728v948H0z" />
          </mask>
          <g mask="url(#a)">
            <rect
              width={1565.31}
              height={449.548}
              x={-139.386}
              y={-291}
              fill="#001330"
              rx={224.774}
              transform="rotate(29.976 -139.386 -291)"
            />

            <motion.rect
              width={336.256}
              height={54.62}
              x={orangeX}
              y={orangeY}
              // x={59.29}
              // y={76}
              fill="#8E641A"
              rx={27.31}
              transform="rotate(29.976 59.29 76)"
            />
            <rect
              width={336.256}
              height={54.62}
              x={1313.29}
              y={239}
              fill="#8E641A"
              rx={27.31}
              transform="rotate(29.976 1313.29 239)"
            />
            <rect
              width={336.256}
              height={118.866}
              x={1376.39}
              y={404}
              fill="#8E641A"
              rx={59.433}
              transform="rotate(29.976 1376.39 404)"
            />
            <rect
              width={200.351}
              height={32.575}
              x={1015.28}
              y={699}
              fill="#8E641A"
              rx={16.287}
              transform="rotate(29.976 1015.28 699)"
            />
            <path
              fill="#fff"
              d="M401.88 352.7q-5.6 0-8.47-3.15-2.87-3.22-2.87-9.17v-2.8h7.28v3.36q0 4.76 3.99 4.76 1.96 0 2.94-1.12 1.05-1.19 1.05-3.78 0-3.08-1.4-5.39-1.4-2.38-5.18-5.67-4.76-4.2-6.65-7.56-1.89-3.43-1.89-7.7 0-5.81 2.94-8.96 2.94-3.22 8.54-3.22 5.53 0 8.33 3.22 2.87 3.15 2.87 9.1v2.03h-7.28v-2.52q0-2.52-.98-3.64-.98-1.19-2.87-1.19-3.85 0-3.85 4.69 0 2.66 1.4 4.97 1.47 2.31 5.25 5.6 4.83 4.2 6.65 7.63t1.82 8.05q0 6.02-3.01 9.24-2.94 3.22-8.61 3.22m27.165 0q-5.67 0-8.68-3.22t-3.01-9.1v-25.76q0-5.88 3.01-9.1t8.68-3.22 8.68 3.22 3.01 9.1v25.76q0 5.88-3.01 9.1t-8.68 3.22m0-7q3.99 0 3.99-4.83v-26.74q0-4.83-3.99-4.83t-3.99 4.83v26.74q0 4.83 3.99 4.83m16.897-42.7h11.62q5.95 0 8.68 2.8 2.73 2.73 2.73 8.47v1.96q0 3.78-1.26 6.16-1.19 2.38-3.71 3.43v.14q5.74 1.96 5.74 10.22v4.2q0 5.67-3.01 8.68-2.94 2.94-8.68 2.94h-12.11zm10.71 19.95q2.31 0 3.43-1.19 1.19-1.19 1.19-3.99v-2.73q0-2.66-.98-3.85-.909-1.19-2.94-1.19h-3.71v12.95zm1.4 22.05q2.03 0 3.01-1.05.98-1.12.98-3.78v-4.27q0-3.36-1.19-4.62-1.119-1.33-3.78-1.33h-3.43V345zm16.191-42h11.41q5.95 0 8.68 2.8 2.73 2.73 2.73 8.47v3.01q0 7.63-5.04 9.66v.14q2.8.84 3.92 3.43 1.19 2.59 1.19 6.93v8.61q0 2.1.14 3.43.14 1.26.7 2.52h-7.84q-.42-1.19-.56-2.24t-.14-3.78v-8.96q0-3.36-1.12-4.69-1.05-1.33-3.71-1.33h-2.66v21h-7.7zm10.5 21q2.31 0 3.43-1.19 1.19-1.19 1.19-3.99v-3.78q0-2.66-.98-3.85-.91-1.19-2.94-1.19h-3.5v14zm17.732-21h21v7h-13.3v12.95h10.57v7h-10.57V345h13.3v7h-21zm36.641 0h9.66l7.49 29.33h.14V303h6.86v49h-7.91l-9.24-35.77h-.14V352h-6.86zm41.003 49.7q-5.67 0-8.68-3.22t-3.01-9.1v-25.76q0-5.88 3.01-9.1t8.68-3.22 8.68 3.22 3.01 9.1v25.76q0 5.88-3.01 9.1t-8.68 3.22m0-7q3.99 0 3.99-4.83v-26.74q0-4.83-3.99-4.83t-3.99 4.83v26.74q0 4.83 3.99 4.83m.7-54.04h8.4l-7.49 8.05h-5.81zm26.207 61.04q-5.6 0-8.47-3.15-2.87-3.22-2.87-9.17v-2.8h7.28v3.36q0 4.76 3.99 4.76 1.96 0 2.94-1.12 1.05-1.19 1.05-3.78 0-3.08-1.4-5.39-1.4-2.38-5.18-5.67-4.76-4.2-6.65-7.56-1.89-3.43-1.89-7.7 0-5.81 2.94-8.96 2.94-3.22 8.54-3.22 5.53 0 8.33 3.22 2.87 3.15 2.87 9.1v2.03h-7.28v-2.52q0-2.52-.98-3.64-.98-1.19-2.87-1.19-3.85 0-3.85 4.69 0 2.66 1.4 4.97 1.47 2.31 5.25 5.6 4.83 4.2 6.65 7.63t1.82 8.05q0 6.02-3.01 9.24-2.94 3.22-8.61 3.22"
            />
            <rect
              width={489.459}
              height={140.57}
              x={148.235}
              y={297}
              fill="#8E641A"
              rx={70.285}
              transform="rotate(29.976 148.235 297)"
            />
            <rect
              width={489.459}
              height={140.57}
              x={667.235}
              y={111}
              fill="#8E641A"
              rx={70.285}
              transform="rotate(29.976 667.235 111)"
            />
            <rect
              width={489.459}
              height={140.57}
              x={651.235}
              y={-24}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 651.235 -24)"
            />
            <rect
              width={489.459}
              height={140.57}
              x={984.235}
              y={441}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 984.235 441)"
            />
            <rect
              width={489.459}
              height={140.57}
              x={1360.23}
              y={43}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 1360.23 43)"
            />
            <rect
              width={489.459}
              height={140.57}
              x={845.235}
              y={-121}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 845.235 -121)"
            />
            <rect
              width={200.351}
              height={32.575}
              x={994.275}
              y={1}
              fill="#8E641A"
              rx={16.287}
              transform="rotate(29.976 994.275 1)"
            />
          </g>
        </svg>
      </div>
      <motion.div
        className="w-52 h-aboutus sm:w-10/12 sm:h-55/100 overflow-hidden sm:ps-10 absolute rounded-full mt-negative-large sm:mt-0
        sm:right-negative-very-large flex items-end shadow-large rotate-20 sm:rotate-134 right-0"
      >
        <div
          className="h-aboutus w-screen sm:w-screen sm:h-screen bg-about_us-bg bg-no-repeat absolute sm:relative
            bg-cover sm:bg-contain rotate-20neg sm:rotate-134neg left-0 scale-150 sm:scale-105"
        />
      </motion.div>
      {/* <div className="absolute visible w-screen h-screen sm:hidden">
        <div className="absolute w-full h-screen overflow-x-hidden">
          <motion.div
            style={{ rotate: DEFAULT_ROTATE_MOBILE }}
            className="w-32 h-aboutus bg-dark-blue absolute mt-negative-large rounded-full flex items-center justify-center"
          >
            <h1 className="text-3xl text-center font-bebas_neue text-white rotate-25 z-10">
              Sobre Nós
            </h1>
          </motion.div>
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX,
              y: orangeY,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-6 h-28 bg-custom-orange absolute rounded-full left-0 mt-10"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX1,
              y: orangeY1,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-12 h-32 bg-custom-orange absolute rounded-full left-0 ms-5 mt-72"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX2,
              y: orangeY2,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-12 h-44 bg-custom-orange absolute rounded-full left-0 ms-28 mt-32"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX,
              y: blueY,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-12 h-56 bg-dark-blue absolute rounded-full left-0 ms-28 mt-16"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX1,
              y: blueY1,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-120"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX3,
              y: orangeY3,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 ms-135 mt-20"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX4,
              y: orangeY4,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full right-0 mt-100 "
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX2,
              y: blueY2,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full right-0 mt-105 me-80 "
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX5,
              y: orangeY5,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full right-0 mt-118 me-105 "
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX3,
              y: blueY3,

              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full right-negative mt-40 ms-10"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX6,
              y: orangeY6,
              rotate: DEFAULT_ROTATE_MOBILE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full right-0 mt-96 me-32 "
          />
        </div>
      </div>

      <div className="absolute invisible w-screen h-screen sm:visible">
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{ x: tittleValueX, rotate: DEFAULT_ROTATE }}
            className="w-10/12 h-2/5 bg-dark-blue absolute rounded-full left-negative flex items-center justify-center mt-32 "
          >
            <h1 className="text-7xl me-64 text-center font-bebas_neue text-white rotate-150">
              Sobre Nós
            </h1>
          </motion.div>
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX,
              y: orangeY,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 mt-36"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX1,
              y: orangeY1,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-32 mt-100"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX2,
              y: orangeY2,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full left-0 ms-110 mt-72"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX,
              y: blueY,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-105 mt-32"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX1,
              y: blueY1,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full left-0 ms-120"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX3,
              y: orangeY3,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full left-0 ms-135 mt-20"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX4,
              y: orangeY4,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-custom-orange absolute rounded-full right-0 mt-100 "
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX2,
              y: blueY2,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full right-0 mt-105 me-80 "
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX5,
              y: orangeY5,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full right-0 mt-118 me-105 "
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: blueX3,
              y: blueY3,

              rotate: DEFAULT_ROTATE,
            }}
            className="w-4/12 h-1/6 bg-dark-blue absolute rounded-full right-negative mt-40 ms-10"
          />
        </div>
        <div className="absolute w-full h-full overflow-x-hidden">
          <motion.div
            style={{
              x: orangeX6,
              y: orangeY6,
              rotate: DEFAULT_ROTATE,
            }}
            className="w-2/12 h-5/100 bg-custom-orange absolute rounded-full right-0 mt-96 me-32 "
          />
        </div>
      </div>
      <motion.div
        className="w-52 h-aboutus sm:w-10/12 sm:h-55/100 overflow-hidden sm:ps-10 absolute rounded-full mt-negative-large sm:mt-0
        sm:right-negative-very-large flex items-end shadow-large rotate-20 sm:rotate-134 right-0"
      >
        <div
          className="h-aboutus w-screen sm:w-screen sm:h-screen bg-about_us-bg bg-no-repeat absolute sm:relative
            bg-cover sm:bg-contain rotate-20neg sm:rotate-134neg left-0 scale-150 sm:scale-105"
        />
      </motion.div>
      <div className="w-10 h-110"></div> */}
    </div>
  );
};

export default AboutUsHeader;
