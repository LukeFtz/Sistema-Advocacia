"use client";
import React, { useRef } from "react";
import type { SVGProps } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
const TITLE_DEFAULT = -350;

const INITIAL_ORANGE_X = 59.29;
const INITIAL_ORANGE_X_1 = 1313.29;
const INITIAL_ORANGE_X_2 = 1376.39;
const INITIAL_ORANGE_X_3 = 1015.28;
const INITIAL_ORANGE_X_4 = 148.235;
const INITIAL_ORANGE_X_5 = 667.235;
const INITIAL_ORANGE_X_6 = 994.275;

const INITIAL_ORANGE_MOBILE_X = 379.48;
const INITIAL_ORANGE_MOBILE_X_1 = 365.917;
const INITIAL_ORANGE_MOBILE_X_2 = 56.593;
const INITIAL_ORANGE_MOBILE_X_3 = 316.294;
const INITIAL_ORANGE_MOBILE_X_4 = 77.093;
const INITIAL_ORANGE_MOBILE_X_5 = 177.316;
const INITIAL_ORANGE_MOBILE_X_6 = 220.391;

const INITIAL_BLUE_X = 651.235;
const INITIAL_BLUE_X_1 = 984.235;
const INITIAL_BLUE_X_2 = 1360.23;
const INITIAL_BLUE_X_3 = 845.235;

const INITIAL_BLUE_X_MOBILE = 401.518;
const INITIAL_BLUE_X_MOBILE_1 = 207.228;
const INITIAL_BLUE_X_MOBILE_2 = 184.645;
const INITIAL_BLUE_X_MOBILE_3 = 326.852;

const AboutUsHeader: React.FC = (props: SVGProps<SVGSVGElement>) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const orangeX = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X, INITIAL_ORANGE_X + 150],
    {
      clamp: true,
    }
  );
  const orangeX1 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X_1, INITIAL_ORANGE_X_1 + 180],
    {
      clamp: true,
    }
  );
  const orangeX2 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X_2, INITIAL_ORANGE_X_2 + 80],
    {
      clamp: true,
    }
  );
  const orangeX3 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X_3, INITIAL_ORANGE_X_3 + 40],
    {
      clamp: true,
    }
  );
  const orangeX4 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X_4, INITIAL_ORANGE_X_4 + 100],
    {
      clamp: true,
    }
  );
  const orangeX5 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X_5, INITIAL_ORANGE_X_5 + 180],
    {
      clamp: true,
    }
  );
  const orangeX6 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_X_6, INITIAL_ORANGE_X_6 + 180],
    {
      clamp: true,
    }
  );

  const blueX = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X, INITIAL_BLUE_X - 150],
    {
      clamp: true,
    }
  );

  const blueX1 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_1, INITIAL_BLUE_X_1 - 150],
    {
      clamp: true,
    }
  );

  const blueX2 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_2, INITIAL_BLUE_X_2 - 150],
    {
      clamp: true,
    }
  );

  const blueX3 = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_3, INITIAL_BLUE_X_3 - 150],
    {
      clamp: true,
    }
  );

  const orangeX_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X, INITIAL_ORANGE_MOBILE_X + 50],
    {
      clamp: true,
    }
  );
  const orangeX1_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X_1, INITIAL_ORANGE_MOBILE_X_1 + 100],
    {
      clamp: true,
    }
  );
  const orangeX2_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X_2, INITIAL_ORANGE_MOBILE_X_2 + 150],
    {
      clamp: true,
    }
  );
  const orangeX3_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X_3, INITIAL_ORANGE_MOBILE_X_3 + 5],
    {
      clamp: true,
    }
  );
  const orangeX4_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X_4, INITIAL_ORANGE_MOBILE_X_4 + 150],
    {
      clamp: true,
    }
  );
  const orangeX5_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X_5, INITIAL_ORANGE_MOBILE_X_5 + 150],
    {
      clamp: true,
    }
  );
  const orangeX6_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_ORANGE_MOBILE_X_6, INITIAL_ORANGE_MOBILE_X_6 + 150],
    {
      clamp: true,
    }
  );

  const blueX_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_MOBILE, INITIAL_BLUE_X_MOBILE - 50],
    {
      clamp: true,
    }
  );
  const blueX1_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_MOBILE_1, INITIAL_BLUE_X_MOBILE_1 - 100],
    {
      clamp: true,
    }
  );
  const blueX2_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_MOBILE_2, INITIAL_BLUE_X_MOBILE_2 - 100],
    {
      clamp: true,
    }
  );
  const blueX3_mobile = useTransform(
    scrollYProgress,
    [0, 1],
    [INITIAL_BLUE_X_MOBILE_3, INITIAL_BLUE_X_MOBILE_3 - 100],
    {
      clamp: true,
    }
  );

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
              y={76}
              // y={orangeY}
              // x={59.29}
              fill="#8E641A"
              rx={27.31}
              transform="rotate(29.976 59.29 76)"
            />
            <motion.rect
              width={336.256}
              height={54.62}
              x={orangeX1}
              y={239}
              // y={orangeY1}
              // x={1313.29}
              fill="#8E641A"
              rx={27.31}
              transform="rotate(29.976 1313.29 239)"
            />
            <motion.rect
              width={336.256}
              height={118.866}
              x={orangeX2}
              y={404}
              // y={orangeY2}
              // x={1376.39}
              fill="#8E641A"
              rx={59.433}
              transform="rotate(29.976 1376.39 404)"
            />
            <motion.rect
              width={200.351}
              height={32.575}
              x={orangeX3}
              y={699}
              // y={orangeY3}
              // x={1015.28}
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
              y={297}
              // y={orangeY4}
              // x={148.235}
              fill="#8E641A"
              rx={70.285}
              transform="rotate(29.976 148.235 297)"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={orangeX5}
              y={111}
              // y={orangeY5}
              // x={667.235}
              fill="#8E641A"
              rx={70.285}
              transform="rotate(29.976 667.235 111)"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={blueX}
              y={-24}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 651.235 -24)"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={blueX1}
              y={441}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 984.235 441)"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={blueX2}
              y={43}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 1360.23 43)"
            />
            <motion.rect
              width={489.459}
              height={140.57}
              x={blueX3}
              y={-121}
              fill="#001330"
              rx={70.285}
              transform="rotate(29.976 845.235 -121)"
            />
            <motion.rect
              width={200.351}
              height={32.575}
              x={orangeX6}
              y={1}
              // y={orangeY6}
              // x={994.275}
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
            <motion.rect
              width={84.829}
              height={14.345}
              x={orangeX_mobile}
              y={320}
              fill="#8E641A"
              rx={7.173}
              transform="rotate(70 379.48 320)"
            />
            <motion.rect
              width={105.501}
              height={29.708}
              x={orangeX1_mobile}
              y={375}
              fill="#8E641A"
              rx={14.854}
              transform="rotate(70 365.917 375)"
            />
            <motion.rect
              width={167.634}
              height={39.217}
              x={blueX_mobile}
              y={248.062}
              fill="#001330"
              rx={19.608}
              transform="rotate(70 401.518 248.062)"
            />
            <motion.rect
              width={126.352}
              height={14.465}
              x={orangeX2_mobile}
              y={45}
              fill="#8E641A"
              rx={7.233}
              transform="rotate(70 56.593 45)"
            />
            <motion.rect
              width={77.473}
              height={10.191}
              x={orangeX3_mobile}
              y={489.394}
              fill="#8E641A"
              rx={5.095}
              transform="rotate(70 316.294 489.394)"
            />
            <motion.rect
              width={203.107}
              height={45.789}
              x={blueX1_mobile}
              y={-33.583}
              fill="#001330"
              rx={22.894}
              transform="rotate(70 207.228 -33.583)"
            />
            <motion.rect
              width={126.503}
              height={38.693}
              x={orangeX4_mobile}
              y={242.892}
              fill="#8E641A"
              rx={19.347}
              transform="rotate(70 77.093 242.892)"
            />
            <motion.rect
              width={120.209}
              height={31.198}
              x={orangeX5_mobile}
              y={168}
              fill="#8E641A"
              rx={15.599}
              transform="rotate(70 177.316 168)"
            />
            <motion.rect
              width={145.489}
              height={31.547}
              x={blueX2_mobile}
              y={120}
              fill="#001330"
              rx={15.599}
              transform="rotate(70 184.645 120)"
            />
            <motion.rect
              width={167.634}
              height={39.217}
              x={blueX3_mobile}
              y={372}
              fill="#001330"
              rx={19.608}
              transform="rotate(70 326.852 372)"
            />
            <motion.rect
              width={74.627}
              height={12.122}
              x={orangeX6_mobile}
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
          className="h-aboutus w-screen sm:w-screen sm:h-screen bg-about_us-bg-mob  sm:bg-about_us-bg bg-no-repeat absolute sm:relative
            bg-contain sm:bg-contain rotate-25neg sm:rotate-134neg left-0 scale-150 sm:scale-105"
        />
      </motion.div>
      <div className=" w-10 h-screen"></div>
      <div ref={ref} className=" w-10 h-screen"></div>
    </div>
  );
};

export default AboutUsHeader;
