"use client";
import React, { useEffect, useRef } from "react";
import about_us_img from "public/geral/about_us.jpg";
import type { SVGProps } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";

const DEFAULT_ROTATE = -150;
const TITLE_DEFAULT = -350;
const INITIAL_ORANGE_X = 59.29;
const INITIAL_ORANGE_Y = 96;
// const INITIAL_ORANGE_X_FINAL = 59.29;
const INITIAL_ORANGE_Y_FINAL = 76;

const INITIAL_ORANGE_X_1 = 1373.29;
const INITIAL_ORANGE_Y_1 = 259;
const INITIAL_ORANGE_X_FINAL_1 = 1313.29;
const INITIAL_ORANGE_Y_FINAL_1 = 239;

const INITIAL_ORANGE_X_2 = 1436.29;
const INITIAL_ORANGE_Y_2 = 424;
const INITIAL_ORANGE_X_FINAL_2 = 1376.39;
const INITIAL_ORANGE_Y_FINAL_2 = 404;

const INITIAL_ORANGE_X_3 = 1075;
const INITIAL_ORANGE_Y_3 = 719;
const INITIAL_ORANGE_X_FINAL_3 = 1015.28;
const INITIAL_ORANGE_Y_FINAL_3 = 699;

const INITIAL_ORANGE_X_4 = 208.29;
const INITIAL_ORANGE_Y_4 = 317;
const INITIAL_ORANGE_X_FINAL_4 = 148.235;
const INITIAL_ORANGE_Y_FINAL_4 = 297;

const INITIAL_ORANGE_X_5 = 727.29;
const INITIAL_ORANGE_Y_5 = 131;
const INITIAL_ORANGE_X_FINAL_5 = 667.235;
const INITIAL_ORANGE_Y_FINAL_5 = 111;

const INITIAL_ORANGE_X_6 = 1054.29;
const INITIAL_ORANGE_Y_6 = 21;
const INITIAL_ORANGE_X_FINAL_6 = 994.275;
const INITIAL_ORANGE_Y_FINAL_6 = 1;

const INITIAL_BLUE_X = -48;
const INITIAL_BLUE_Y = -30;

const DEFAULT_ROTATE_MOBILE = -25;
const TITLE_DEFAULT_MOBILE = -350;
const INITIAL_ORANGE_X_MOBILE = 48;
const INITIAL_ORANGE_Y_MOBILE = 30;
const INITIAL_BLUE_X_MOBILE = -48;
const INITIAL_BLUE_Y_MOBILE = -30;

const AboutUsHeader: React.FC = (props: SVGProps<SVGSVGElement>) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const tittleValueX = useMotionValue<number>(TITLE_DEFAULT);
  const orangeX = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X, INITIAL_ORANGE_X + 150],
    {
      clamp: true,
    }
  );
  // const orangeX = useSpring(INITIAL_ORANGE_X_FINAL, {
  //   stiffness: 250,
  //   damping: 100,
  //   duration: 0,
  //   velocity: 100,
  // });
  const scrollPrev = useMotionValue<number>(0);
  const orangeX1 = useSpring(INITIAL_ORANGE_X_FINAL_1);
  const orangeX2 = useSpring(INITIAL_ORANGE_X_FINAL_2);
  const orangeX3 = useSpring(INITIAL_ORANGE_X_FINAL_3);
  const orangeX4 = useSpring(INITIAL_ORANGE_X_FINAL_4);
  const orangeX5 = useSpring(INITIAL_ORANGE_X_FINAL_5);
  const orangeX6 = useSpring(INITIAL_ORANGE_X_FINAL_6);
  const orangeY = useSpring(INITIAL_ORANGE_Y_FINAL);
  const orangeY1 = useSpring(INITIAL_ORANGE_Y_FINAL_1);
  const orangeY2 = useSpring(INITIAL_ORANGE_Y_FINAL_2);
  const orangeY3 = useSpring(INITIAL_ORANGE_Y_FINAL_3);
  const orangeY4 = useSpring(INITIAL_ORANGE_Y_FINAL_4);
  const orangeY5 = useSpring(INITIAL_ORANGE_Y_FINAL_5);
  const orangeY6 = useSpring(INITIAL_ORANGE_Y_FINAL_6);

  const blueX = useSpring(INITIAL_BLUE_X);
  const blueX1 = useSpring(INITIAL_BLUE_X);
  const blueX2 = useSpring(INITIAL_BLUE_X);
  const blueX3 = useSpring(INITIAL_BLUE_X);
  const blueY = useSpring(INITIAL_BLUE_Y);
  const blueY1 = useSpring(INITIAL_BLUE_Y);
  const blueY2 = useSpring(INITIAL_BLUE_Y);
  const blueY3 = useSpring(INITIAL_BLUE_Y);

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

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // if (latest > scrollPrev.get()) {
    //   orangeX.set(INITIAL_ORANGE_X + latest * 10);
    //   scrollPrev.set(latest);
    // } else {
    //   orangeX.set(INITIAL_ORANGE_X - latest * 10);
    //   scrollPrev.set(latest);
    // }
    console.log("Page scroll: ", scrollYProgress.get());
  });

  // useEffect(() => {
  //   animate(orangeX, INITIAL_ORANGE_X_FINAL, {
  //     duration: 0.5,
  //   });
  //   animate(orangeY, INITIAL_ORANGE_Y_FINAL, {
  //     duration: 0.5,
  //   });

  //   animate(orangeX1, INITIAL_ORANGE_X_FINAL_1, {
  //     duration: 0.5,
  //     delay: 0.5,
  //   });
  //   animate(orangeY1, INITIAL_ORANGE_Y_FINAL_1, {
  //     duration: 0.5,
  //     delay: 0.5,
  //   });

  //   animate(orangeX2, INITIAL_ORANGE_X_FINAL_2, {
  //     duration: 0.5,
  //     delay: 1,
  //   });
  //   animate(orangeY2, INITIAL_ORANGE_Y_FINAL_2, {
  //     duration: 0.5,
  //     delay: 1,
  //   });

  //   animate(orangeX3, INITIAL_ORANGE_X_FINAL_3, {
  //     duration: 0.5,
  //     delay: 0.75,
  //   });
  //   animate(orangeY3, INITIAL_ORANGE_Y_FINAL_3, {
  //     duration: 0.5,
  //     delay: 0.75,
  //   });

  //   animate(orangeX4, INITIAL_ORANGE_X_FINAL_4, {
  //     duration: 0.5,
  //     delay: 1,
  //   });
  //   animate(orangeY4, INITIAL_ORANGE_Y_FINAL_4, {
  //     duration: 0.5,
  //     delay: 1,
  //   });

  //   animate(orangeX5, INITIAL_ORANGE_X_FINAL_5, {
  //     duration: 0.5,
  //     delay: 1.5,
  //   });
  //   animate(orangeY5, INITIAL_ORANGE_Y_FINAL_5, {
  //     duration: 0.5,
  //     delay: 1.5,
  //   });

  //   animate(orangeX6, INITIAL_ORANGE_X_FINAL_6, {
  //     duration: 0.5,
  //   });
  //   animate(orangeY6, INITIAL_ORANGE_Y_FINAL_6, {
  //     duration: 0.5,
  //   });

  //   // ############################################ Blue ######################################
  //   animate(blueX, 0, {
  //     duration: 0.5,
  //   });
  //   animate(blueY, 0, {
  //     duration: 0.5,
  //   });

  //   animate(blueX1, 0, {
  //     duration: 0.5,
  //     delay: 0.5,
  //   });
  //   animate(blueY1, 0, {
  //     duration: 0.5,
  //     delay: 0.5,
  //   });

  //   animate(blueX2, 0, {
  //     duration: 0.5,
  //     delay: 0.75,
  //   });
  //   animate(blueY2, 0, {
  //     duration: 0.5,
  //     delay: 0.75,
  //   });

  //   animate(blueX3, 0, {
  //     duration: 0.5,
  //     delay: 1,
  //   });
  //   animate(blueY3, 0, {
  //     duration: 0.5,
  //     delay: 1,
  //   });
  // }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <div className="absolute w-screen h-screen invisible sm:visible">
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
            <motion.rect
              width={336.256}
              height={54.62}
              x={orangeX1}
              y={orangeY1}
              // x={1313.29}
              // y={239}
              fill="#8E641A"
              rx={27.31}
              transform="rotate(29.976 1313.29 239)"
            />
            <motion.rect
              width={336.256}
              height={118.866}
              x={orangeX2}
              y={orangeY2}
              // x={1376.39}
              // y={404}
              fill="#8E641A"
              rx={59.433}
              transform="rotate(29.976 1376.39 404)"
            />
            <motion.rect
              width={200.351}
              height={32.575}
              x={orangeX3}
              y={orangeY3}
              // x={1015.28}
              // y={699}
              fill="#8E641A"
              rx={16.287}
              transform="rotate(29.976 1015.28 699)"
            />
            <path
              fill="#fff"
              d="M401.88 352.7q-5.6 0-8.47-3.15-2.87-3.22-2.87-9.17v-2.8h7.28v3.36q0 4.76 3.99 4.76 1.96 0 2.94-1.12 1.05-1.19 1.05-3.78 0-3.08-1.4-5.39-1.4-2.38-5.18-5.67-4.76-4.2-6.65-7.56-1.89-3.43-1.89-7.7 0-5.81 2.94-8.96 2.94-3.22 8.54-3.22 5.53 0 8.33 3.22 2.87 3.15 2.87 9.1v2.03h-7.28v-2.52q0-2.52-.98-3.64-.98-1.19-2.87-1.19-3.85 0-3.85 4.69 0 2.66 1.4 4.97 1.47 2.31 5.25 5.6 4.83 4.2 6.65 7.63t1.82 8.05q0 6.02-3.01 9.24-2.94 3.22-8.61 3.22m27.165 0q-5.67 0-8.68-3.22t-3.01-9.1v-25.76q0-5.88 3.01-9.1t8.68-3.22 8.68 3.22 3.01 9.1v25.76q0 5.88-3.01 9.1t-8.68 3.22m0-7q3.99 0 3.99-4.83v-26.74q0-4.83-3.99-4.83t-3.99 4.83v26.74q0 4.83 3.99 4.83m16.897-42.7h11.62q5.95 0 8.68 2.8 2.73 2.73 2.73 8.47v1.96q0 3.78-1.26 6.16-1.19 2.38-3.71 3.43v.14q5.74 1.96 5.74 10.22v4.2q0 5.67-3.01 8.68-2.94 2.94-8.68 2.94h-12.11zm10.71 19.95q2.31 0 3.43-1.19 1.19-1.19 1.19-3.99v-2.73q0-2.66-.98-3.85-.909-1.19-2.94-1.19h-3.71v12.95zm1.4 22.05q2.03 0 3.01-1.05.98-1.12.98-3.78v-4.27q0-3.36-1.19-4.62-1.119-1.33-3.78-1.33h-3.43V345zm16.191-42h11.41q5.95 0 8.68 2.8 2.73 2.73 2.73 8.47v3.01q0 7.63-5.04 9.66v.14q2.8.84 3.92 3.43 1.19 2.59 1.19 6.93v8.61q0 2.1.14 3.43.14 1.26.7 2.52h-7.84q-.42-1.19-.56-2.24t-.14-3.78v-8.96q0-3.36-1.12-4.69-1.05-1.33-3.71-1.33h-2.66v21h-7.7zm10.5 21q2.31 0 3.43-1.19 1.19-1.19 1.19-3.99v-3.78q0-2.66-.98-3.85-.91-1.19-2.94-1.19h-3.5v14zm17.732-21h21v7h-13.3v12.95h10.57v7h-10.57V345h13.3v7h-21zm36.641 0h9.66l7.49 29.33h.14V303h6.86v49h-7.91l-9.24-35.77h-.14V352h-6.86zm41.003 49.7q-5.67 0-8.68-3.22t-3.01-9.1v-25.76q0-5.88 3.01-9.1t8.68-3.22 8.68 3.22 3.01 9.1v25.76q0 5.88-3.01 9.1t-8.68 3.22m0-7q3.99 0 3.99-4.83v-26.74q0-4.83-3.99-4.83t-3.99 4.83v26.74q0 4.83 3.99 4.83m.7-54.04h8.4l-7.49 8.05h-5.81zm26.207 61.04q-5.6 0-8.47-3.15-2.87-3.22-2.87-9.17v-2.8h7.28v3.36q0 4.76 3.99 4.76 1.96 0 2.94-1.12 1.05-1.19 1.05-3.78 0-3.08-1.4-5.39-1.4-2.38-5.18-5.67-4.76-4.2-6.65-7.56-1.89-3.43-1.89-7.7 0-5.81 2.94-8.96 2.94-3.22 8.54-3.22 5.53 0 8.33 3.22 2.87 3.15 2.87 9.1v2.03h-7.28v-2.52q0-2.52-.98-3.64-.98-1.19-2.87-1.19-3.85 0-3.85 4.69 0 2.66 1.4 4.97 1.47 2.31 5.25 5.6 4.83 4.2 6.65 7.63t1.82 8.05q0 6.02-3.01 9.24-2.94 3.22-8.61 3.22"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={orangeX4}
              y={orangeY4}
              // x={148.235}
              // y={297}
              fill="#8E641A"
              rx={70.285}
              transform="rotate(29.976 148.235 297)"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={orangeX5}
              y={orangeY5}
              // x={667.235}
              // y={111}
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
            <motion.rect
              width={200.351}
              height={32.575}
              x={orangeX6}
              y={orangeY6}
              // x={994.275}
              // y={1}
              fill="#8E641A"
              rx={16.287}
              transform="rotate(29.976 994.275 1)"
            />
          </g>
        </svg>
      </div>
      {/* ***************************************** Mobile ********************************************** */}
      <div className="absolute w-screen h-screen sm:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          // width={430}
          // height={568}
          viewBox="0 0 430 568"
          fill="none"
          {...props}
        >
          <mask
            id="a"
            width={430}
            height={568}
            x={0}
            y={0}
            maskUnits="userSpaceOnUse"
            style={{
              maskType: "alpha",
            }}
          >
            <path fill="#D9D9D9" d="M0 0h430v568H0z" />
          </mask>
          <g mask="url(#a)">
            <rect
              width={558.451}
              height={118.323}
              x={78.186}
              y={-52}
              fill="#001330"
              rx={59.161}
              transform="rotate(70 78.186 -52)"
            />
            <rect
              width={84.829}
              height={14.345}
              x={379.48}
              y={320}
              fill="#8E641A"
              rx={7.173}
              transform="rotate(70 379.48 320)"
            />
            <rect
              width={105.501}
              height={29.708}
              x={365.917}
              y={375}
              fill="#8E641A"
              rx={14.854}
              transform="rotate(70 365.917 375)"
            />
            <rect
              width={167.634}
              height={39.217}
              x={401.518}
              y={248.062}
              fill="#001330"
              rx={19.608}
              transform="rotate(70 401.518 248.062)"
            />
            <rect
              width={126.352}
              height={14.465}
              x={56.593}
              y={45}
              fill="#8E641A"
              rx={7.233}
              transform="rotate(70 56.593 45)"
            />
            <rect
              width={77.473}
              height={10.191}
              x={316.294}
              y={489.394}
              fill="#8E641A"
              rx={5.095}
              transform="rotate(70 316.294 489.394)"
            />
            <rect
              width={203.107}
              height={45.789}
              x={207.228}
              y={-33.583}
              fill="#001330"
              rx={22.894}
              transform="rotate(70 207.228 -33.583)"
            />
            <rect
              width={126.503}
              height={38.693}
              x={77.093}
              y={242.892}
              fill="#8E641A"
              rx={19.347}
              transform="rotate(70 77.093 242.892)"
            />
            <rect
              width={120.209}
              height={31.198}
              x={177.316}
              y={168}
              fill="#8E641A"
              rx={15.599}
              transform="rotate(70 177.316 168)"
            />
            <rect
              width={145.489}
              height={31.547}
              x={184.645}
              y={120}
              fill="#001330"
              rx={15.599}
              transform="rotate(70 184.645 120)"
            />
            <rect
              width={167.634}
              height={39.217}
              x={326.852}
              y={372}
              fill="#001330"
              rx={19.608}
              transform="rotate(70 326.852 372)"
            />
            <rect
              width={74.627}
              height={12.122}
              x={220.391}
              y={29}
              fill="#8E641A"
              rx={6.061}
              transform="rotate(70 220.391 29)"
            />
            <path
              fill="#fff"
              d="M75.6 231.25q-2 0-3.025-1.125-1.025-1.15-1.025-3.275v-1h2.6v1.2q0 1.7 1.425 1.7.7 0 1.05-.4.375-.424.375-1.35 0-1.1-.5-1.925-.5-.85-1.85-2.025-1.7-1.5-2.375-2.7-.675-1.225-.675-2.75 0-2.075 1.05-3.2 1.05-1.15 3.05-1.15 1.975 0 2.975 1.15 1.025 1.125 1.025 3.25v.725h-2.6v-.9q0-.9-.35-1.3-.35-.425-1.025-.425-1.375 0-1.375 1.675 0 .95.5 1.775.525.825 1.875 2 1.725 1.5 2.375 2.725t.65 2.875q0 2.15-1.075 3.3-1.05 1.15-3.075 1.15m9.702 0q-2.025 0-3.1-1.15t-1.075-3.25v-9.2q0-2.1 1.075-3.25t3.1-1.15 3.1 1.15q1.074 1.15 1.075 3.25v9.2q0 2.1-1.075 3.25t-3.1 1.15m0-2.5q1.425 0 1.425-1.725v-9.55q0-1.725-1.425-1.725t-1.425 1.725v9.55q0 1.725 1.425 1.725m6.034-15.25h4.15q2.125 0 3.1 1 .975.975.975 3.025v.7q0 1.35-.45 2.2a2.5 2.5 0 0 1-1.325 1.225v.05q2.05.7 2.05 3.65v1.5q0 2.025-1.075 3.1-1.05 1.05-3.1 1.05h-4.324zm3.826 7.125q.825 0 1.224-.425.425-.425.425-1.425v-.975q0-.95-.35-1.375-.324-.425-1.05-.425h-1.325v4.625zm.5 7.875q.724 0 1.075-.375.35-.4.35-1.35v-1.525q0-1.2-.425-1.65-.4-.475-1.35-.475h-1.225v5.375zm5.782-15h4.075q2.125 0 3.1 1 .975.975.975 3.025v1.075q0 2.726-1.8 3.45v.05q1 .3 1.4 1.225.425.925.425 2.475v3.075q0 .75.05 1.225.05.45.25.9h-2.8a4 4 0 0 1-.2-.8q-.05-.375-.05-1.35v-3.2q0-1.2-.4-1.675-.375-.475-1.325-.475h-.95v7.5h-2.75zm3.75 7.5q.825 0 1.225-.425.425-.425.425-1.425v-1.35q0-.95-.35-1.375-.326-.425-1.05-.425h-1.25v5zm6.333-7.5h7.5v2.5h-4.75v4.625h3.775v2.5h-3.775v5.375h4.75v2.5h-7.5zm13.086 0h3.45l2.675 10.475h.05V213.5h2.45V231h-2.825l-3.3-12.775h-.05V231h-2.45zm14.644 17.75q-2.025 0-3.1-1.15t-1.075-3.25v-9.2q0-2.1 1.075-3.25t3.1-1.15 3.1 1.15 1.075 3.25v9.2q0 2.1-1.075 3.25t-3.1 1.15m0-2.5q1.425 0 1.425-1.725v-9.55q0-1.725-1.425-1.725t-1.425 1.725v9.55q0 1.725 1.425 1.725m.25-19.3h3l-2.675 2.875h-2.075zm9.36 21.8q-2 0-3.025-1.125-1.025-1.15-1.025-3.275v-1h2.6v1.2q0 1.7 1.425 1.7.699 0 1.05-.4.375-.424.375-1.35 0-1.1-.5-1.925-.5-.85-1.85-2.025-1.7-1.5-2.375-2.7-.675-1.225-.675-2.75 0-2.075 1.05-3.2 1.05-1.15 3.05-1.15 1.974 0 2.975 1.15 1.025 1.125 1.025 3.25v.725h-2.6v-.9q0-.9-.35-1.3-.35-.425-1.025-.425-1.375 0-1.375 1.675 0 .95.5 1.775.525.825 1.875 2 1.725 1.5 2.375 2.725t.65 2.875q0 2.15-1.075 3.3-1.05 1.15-3.075 1.15"
            />
          </g>
        </svg>
      </div>
      <motion.div
        className="w-52 h-aboutus sm:w-10/12 sm:h-55/100 overflow-hidden sm:ps-10 absolute rounded-full mt-negative-large sm:mt-0
        sm:right-negative-very-large flex items-end shadow-large rotate-25 sm:rotate-134 right-0"
      >
        <div
          className="h-aboutus w-screen sm:w-screen sm:h-screen bg-about_us-bg-mob sm:bg-about_us-bg bg-no-repeat absolute sm:relative
            bg-contain sm:bg-contain rotate-25neg sm:rotate-134neg left-0 scale-150 sm:scale-105"
        />
      </motion.div>
      <div className=" w-10 h-screen"></div>
      <div ref={ref} className=" w-10 h-screen"></div>
    </div>
  );
};

export default AboutUsHeader;
