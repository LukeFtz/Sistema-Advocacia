"use client";
import {
  // getClientIP,
  postArticlesRating,
} from "@/utilities/requests/layoutRequests";
import {
  ipRes,
  ratingComponent,
  ratingRes,
  starsNumbers,
} from "@/utilities/types";
import { motion, useMotionValue } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

const Rating: React.FC<ratingComponent> = ({ rating, article }) => {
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

  // let userAvaliation: number | null = null;
  const [userAvaliation, setUserAvaliation] = useState<number | null>(null);
  const [ratingRes, setRatingRes] = useState<ratingRes>({ rating });

  let avaliation: number = 0;
  let { ip }: ipRes = {
    ip: "0.0.0.0",
  };

  const postRating = async () => {
    const aux = await postArticlesRating({
      article,
      rating: avaliation,
      // ipaddress: ip,
    });
    // setUserAvaliation(avaliation);
    setUserAvaliation(avaliation);
    setRatingRes(aux);
  };

  // const getIP = async () => {
  //   const aux = await getClientIP();
  //   ip = aux.ip;
  // };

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
    if (userAvaliation) {
      if (userAvaliation === 0.5) {
        defineStarsNumbers({ stars: "HALF" });
      } else if (userAvaliation === 1) {
        defineStarsNumbers({ stars: "ONE" });
      } else if (userAvaliation === 1.5) {
        defineStarsNumbers({ stars: "ONE_HALF" });
      } else if (userAvaliation === 2) {
        defineStarsNumbers({ stars: "TWO" });
      } else if (userAvaliation === 2.5) {
        defineStarsNumbers({ stars: "TWO_HALF" });
      } else if (userAvaliation === 3) {
        defineStarsNumbers({ stars: "THREE" });
      } else if (userAvaliation === 3.5) {
        defineStarsNumbers({ stars: "THREE_HALF" });
      } else if (userAvaliation === 4) {
        defineStarsNumbers({ stars: "FOUR" });
      } else if (userAvaliation === 4.5) {
        defineStarsNumbers({ stars: "FOUR_HALF" });
      } else {
        defineStarsNumbers({ stars: "FIVE" });
      }
    } else if (rating.count === 0) {
      defineStarsNumbers({ stars: "NONE" });
    } else if (rating.value <= 0.5) {
      defineStarsNumbers({ stars: "HALF" });
    } else if (rating.value <= 1) {
      defineStarsNumbers({ stars: "ONE" });
    } else if (rating.value <= 1.5) {
      defineStarsNumbers({ stars: "ONE_HALF" });
    } else if (rating.value <= 2) {
      defineStarsNumbers({ stars: "TWO" });
    } else if (rating.value <= 2.5) {
      defineStarsNumbers({ stars: "TWO_HALF" });
    } else if (rating.value <= 3) {
      defineStarsNumbers({ stars: "THREE" });
    } else if (rating.value <= 3.5) {
      defineStarsNumbers({ stars: "THREE_HALF" });
    } else if (rating.value <= 4) {
      defineStarsNumbers({ stars: "FOUR" });
    } else if (rating.value <= 4.5 || rating.value < 5) {
      defineStarsNumbers({ stars: "FOUR_HALF" });
    } else {
      defineStarsNumbers({ stars: "FIVE" });
    }
  };

  const mouseOnStar1 = (e: React.PointerEvent<HTMLDivElement>) => {
    if (starRef1 && starRef1.current) {
      const position = e.pageX;
      const starWidth = starRef1.current.clientWidth;
      const offset = starRef1.current.offsetLeft;
      const onElementPosition = Math.abs(position - offset);
      if (onElementPosition <= starWidth / 2) {
        defineStarsNumbers({ stars: "HALF" });
        avaliation = 0.5;
      } else {
        defineStarsNumbers({ stars: "ONE" });
        avaliation = 1;
      }
    }
  };

  const mouseOnStar2 = (e: React.PointerEvent<HTMLDivElement>) => {
    if (starRef2 && starRef2.current) {
      const position = e.pageX;
      const starWidth = starRef2.current.clientWidth;
      const offset = starRef2.current.offsetLeft;
      const onElementPosition = Math.abs(position - offset);
      if (onElementPosition > 0 && onElementPosition <= starWidth / 2) {
        defineStarsNumbers({ stars: "ONE_HALF" });
        avaliation = 1.5;
      } else {
        defineStarsNumbers({ stars: "TWO" });
        avaliation = 2;
      }
    }
  };

  const mouseOnStar3 = (e: React.PointerEvent<HTMLDivElement>) => {
    if (starRef3 && starRef3.current) {
      const position = e.pageX;
      const starWidth = starRef3.current.clientWidth;
      const offset = starRef3.current.offsetLeft;
      const onElementPosition = Math.abs(position - offset);
      if (onElementPosition > 0 && onElementPosition <= starWidth / 2) {
        defineStarsNumbers({ stars: "TWO_HALF" });
        avaliation = 2.5;
      } else {
        defineStarsNumbers({ stars: "THREE" });
        avaliation = 3;
      }
    }
  };

  const mouseOnStar4 = (e: React.PointerEvent<HTMLDivElement>) => {
    if (starRef4 && starRef4.current) {
      const position = e.pageX;
      const starWidth = starRef4.current.clientWidth;
      const offset = starRef4.current.offsetLeft;
      const onElementPosition = Math.abs(position - offset);
      if (onElementPosition > 0 && onElementPosition <= starWidth / 2) {
        defineStarsNumbers({ stars: "THREE_HALF" });
        avaliation = 3.5;
      } else {
        defineStarsNumbers({ stars: "FOUR" });
        avaliation = 4;
      }
    }
  };

  const mouseOnStar5 = (e: React.PointerEvent<HTMLDivElement>) => {
    if (starRef5 && starRef5.current) {
      const position = e.pageX;
      const starWidth = starRef5.current.clientWidth;
      const offset = starRef5.current.offsetLeft;
      const onElementPosition = Math.abs(position - offset);
      if (onElementPosition > 0 && onElementPosition <= starWidth / 2) {
        defineStarsNumbers({ stars: "FOUR_HALF" });
        avaliation = 4.5;
      } else {
        defineStarsNumbers({ stars: "FIVE" });
        avaliation = 5;
      }
    }
  };

  useEffect(() => {
    defineStars();
    // getIP();
  }, [userAvaliation]);

  return (
    <div className="flex items-center">
      <div className="flex gap-x-1" onMouseLeave={defineStars}>
        <div
          ref={starRef1}
          onPointerMove={(e) => mouseOnStar1(e)}
          onClick={postRating}
          className="star w-7 h-7 bg-neutral-400"
        >
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star1 }}
          />
        </div>
        <div
          ref={starRef2}
          onPointerMove={(e) => mouseOnStar2(e)}
          onClick={postRating}
          className="star w-7 h-7 bg-neutral-400"
        >
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star2 }}
          />
        </div>
        <div
          ref={starRef3}
          onPointerMove={(e) => mouseOnStar3(e)}
          onClick={postRating}
          className="star w-7 h-7 bg-neutral-400"
        >
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star3 }}
          />
        </div>
        <div
          ref={starRef4}
          onPointerMove={(e) => mouseOnStar4(e)}
          onClick={postRating}
          className="star w-7 h-7 bg-neutral-400"
        >
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star4 }}
          />
        </div>
        <div
          ref={starRef5}
          onPointerMove={(e) => mouseOnStar5(e)}
          onClick={postRating}
          className="star w-7 h-7 bg-neutral-400"
        >
          <motion.div
            className="h-full bg-yellow-400"
            style={{ width: star5 }}
          />
        </div>
      </div>

      {ratingRes && ratingRes.rating.count === 0 ? (
        <p className="font-bai_jamjuree font-bold text-neutral-600">
          Artigo ainda não avaliado
        </p>
      ) : (
        <div className="mx-2 flex items-center">
          <p className="font-bai_jamjuree font-bold text-xl text-custom-orange">
            {ratingRes.rating.value}
          </p>
          <p className="font-bai_jamjuree text-sm text-neutral-600">
            &nbsp;- {ratingRes.rating.count}{" "}
            {ratingRes.rating.count === 1 ? "Avaliação" : "Avaliações"}
          </p>
        </div>
      )}
    </div>
  );
};

export default Rating;
