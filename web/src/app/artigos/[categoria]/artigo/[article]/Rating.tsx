"use client";
import { postArticlesRating } from "@/utilities/requests/layoutRequests";
import { motion, useMotionValue } from "framer-motion";
import React, { useEffect, useRef } from "react";

const Rating: React.FC = () => {
  const starRef = useRef<HTMLDivElement>(null);
  const star1 = useMotionValue<number>(0);
  const postRating = async () => {
    const aux = await postArticlesRating({ article: 1, rating: 5 });
    console.log(aux);
  };

  useEffect(() => {
    if (starRef && starRef.current) {
      const auxWidth = starRef.current.clientWidth * 0.5;
      star1.set(auxWidth);
    }
  }, []);

  return (
    <div className="ms-10">
      <div
        ref={starRef}
        className="star w-10 h-10 bg-neutral-400"
        onClick={postRating}
      >
        <motion.div
          className="h-full bg-yellow-400"
          style={{ width: star1 }}
        ></motion.div>
      </div>
    </div>
  );
};

export default Rating;
