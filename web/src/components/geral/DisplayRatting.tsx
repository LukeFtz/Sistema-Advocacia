"use client";

import { starsNumbers } from "@/utilities/types";
import { motion, useMotionValue } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

const DisplayRating: React.FC<{ rating: number }> = ({ rating }) => {
  const starRef1 = useRef<HTMLDivElement>(null);
  const starRef2 = useRef<HTMLDivElement>(null);
  const starRef3 = useRef<HTMLDivElement>(null);
  const starRef4 = useRef<HTMLDivElement>(null);
  const starRef5 = useRef<HTMLDivElement>(null);
  const star1 = useMotionValue<number>(0);
  const star2 = useMotionValue<number>(0);
  const star3 = useMotionValue<number>(0);
  const star4 = useMotionValue<number>(0);
  const star5 = useMotionValue<number>(0);

  const defineStarsNumbers = ({ stars }: starsNumbers) => {
    if (starRef1 && starRef1.current) {
      const starWidth = starRef1.current.clientWidth;
      if (stars === "NONE") {
        star2.set(0);
        star2.set(0);
        star3.set(0);
        star4.set(0);
        star5.set(0);
      } else if (stars === "HALF") {
        star1.set(starWidth / 2);
        star2.set(0);
        star3.set(0);
        star4.set(0);
        star5.set(0);
      } else if (stars === "ONE") {
        star1.set(starWidth);
        star2.set(0);
        star3.set(0);
        star4.set(0);
        star5.set(0);
      } else if (stars === "ONE_HALF") {
        star2.set(starWidth / 2);
        star1.set(starWidth);
        star3.set(0);
        star4.set(0);
        star5.set(0);
      } else if (stars === "TWO") {
        star2.set(starWidth);
        star1.set(starWidth);
        star3.set(0);
        star4.set(0);
        star5.set(0);
      } else if (stars === "TWO_HALF") {
        star3.set(starWidth / 2);
        star1.set(starWidth);
        star2.set(starWidth);
        star4.set(0);
        star5.set(0);
      } else if (stars === "THREE") {
        star3.set(starWidth);
        star1.set(starWidth);
        star2.set(starWidth);
        star4.set(0);
        star5.set(0);
      } else if (stars === "THREE_HALF") {
        star4.set(starWidth / 2);
        star1.set(starWidth);
        star2.set(starWidth);
        star3.set(starWidth);
        star5.set(0);
      } else if (stars === "FOUR") {
        star4.set(starWidth);
        star1.set(starWidth);
        star2.set(starWidth);
        star3.set(starWidth);
        star5.set(0);
      } else if (stars === "FOUR_HALF") {
        star5.set(starWidth / 2);
        star1.set(starWidth);
        star2.set(starWidth);
        star3.set(starWidth);
        star4.set(starWidth);
      } else if (stars === "FIVE") {
        star5.set(starWidth);
        star1.set(starWidth);
        star2.set(starWidth);
        star3.set(starWidth);
        star4.set(starWidth);
      }
    }
  };

  const defineStars = () => {
    if (rating === 0) {
      defineStarsNumbers({ stars: "NONE" });
    } else if (rating <= 0.5) {
      defineStarsNumbers({ stars: "HALF" });
    } else if (rating <= 1) {
      defineStarsNumbers({ stars: "ONE" });
    } else if (rating <= 1.5) {
      defineStarsNumbers({ stars: "ONE_HALF" });
    } else if (rating <= 2) {
      defineStarsNumbers({ stars: "TWO" });
    } else if (rating <= 2.5) {
      defineStarsNumbers({ stars: "TWO_HALF" });
    } else if (rating <= 3) {
      defineStarsNumbers({ stars: "THREE" });
    } else if (rating <= 3.5) {
      defineStarsNumbers({ stars: "THREE_HALF" });
    } else if (rating <= 4) {
      defineStarsNumbers({ stars: "FOUR" });
    } else if (rating <= 4.5 || rating < 5) {
      defineStarsNumbers({ stars: "FOUR_HALF" });
    } else {
      defineStarsNumbers({ stars: "FIVE" });
    }
  };
  useEffect(() => {
    defineStars();
  }, []);

  return (
    <div className="flex items-center">
      <div className="flex gap-x-1" onMouseLeave={defineStars}>
        <div ref={starRef1} className="star w-7 h-7 bg-neutral-400">
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star1 }}
          />
        </div>
        <div ref={starRef2} className="star w-7 h-7 bg-neutral-400">
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star2 }}
          />
        </div>
        <div ref={starRef3} className="star w-7 h-7 bg-neutral-400">
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star3 }}
          />
        </div>
        <div ref={starRef4} className="star w-7 h-7 bg-neutral-400">
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star4 }}
          />
        </div>
        <div ref={starRef5} className="star w-7 h-7 bg-neutral-400">
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star5 }}
          />
        </div>
      </div>
    </div>
  );
};

export default DisplayRating;
