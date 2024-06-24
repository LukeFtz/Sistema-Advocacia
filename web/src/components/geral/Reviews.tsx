"use client";
import React, { useEffect, useState } from "react";
import { REVIEWS } from "./reviews_example";
import Image from "next/image";
import DisplayRating from "./DisplayRatting";
import { formatReviewData } from "@/utilities/functions/general";
import { useMotionValue, motion, animate } from "framer-motion";
import { reviewItem } from "@/utilities/types";

const Reviews: React.FC<{ data: reviewItem[][] }> = ({ data }) => {
  const [currentLayer, setCurrentLayer] = useState<number>(0);
  const opacity = useMotionValue<number>(1);

  const finishAnimation = () => {
    animate(opacity, 1, {
      duration: 0.25,
    });
  };

  const selectNewLayer = (layer: number) => {
    animate(opacity, 0, {
      duration: 0.25,
      onComplete: () => {
        setCurrentLayer(layer);
        finishAnimation();
      },
    });
  };

  return (
    <div className="flex w-11/12 sm:w-1/2 mx-auto flex-col justify-center gap-x-3 overflow-x-hidden">
      <p className="font-cinzel text-4xl text-center">Avaliações</p>
      <p className="font-raleway text-lg sm:text-xl text-center my-4 text-custom-orange">
        Veja a opinião dos clientes sobre a equipe Nascimento & Peixoto
        Advogados
      </p>
      <div className="w-full h-full flex sm:flex-col mb-10 sm:mb-0 items-center">
        <div className="gap-x-2 sm:gap-x-4 px-2 grid sm:grid-cols-3 gap-y-2">
          {data[currentLayer].map((item, _i) => (
            <motion.div
              style={{ opacity }}
              key={_i}
              className="sm:w-full h-full flex flex-col"
            >
              <div className="w-20 h-20 sm:w-36 sm:h-36 rounded-full overflow-hidden mb-negative sm:mb-negative-35/10 mx-auto z-10">
                <img
                  src={item.authorAttribution.photoUri}
                  alt={"Foto" + item.authorAttribution.displayName}
                  // width={20}
                  // height={20}
                  // sizes="100%"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </div>
              <div className="shadow-card grow sm:pt-14 pt-positive sm:pt-positive-large flex flex-col justify-between">
                <p className="font-raleway font-semibold text-sm sm:text-lg text-center my-3">
                  {item.authorAttribution.displayName}
                </p>
                <p className="font-raleway text-center px-3 text-xs sm:text-sm mb-4">
                  {item.text.text.substring(0, 200)}
                  {item.text.text.length > 200 ? "..." : ""}
                </p>
                <div className="flex justify-center mb-3 w-1/2 mx-auto">
                  <DisplayRating rating={item.rating} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="w-4 sm:w-1/12 sm:h-4 sm:mx-auto my-auto flex flex-col sm:flex-row justify-center mt-10 mb-20 gap-2 items-center">
          {data.map((item, index) => (
            <div
              key={index}
              className={
                currentLayer === index
                  ? "w-4 h-4 bg-dark-blue rounded-full transition-all"
                  : "w-3 h-3 bg-blue-900 rounded-full transition-all hover:cursor-pointer"
              }
              onClick={() => selectNewLayer(index)}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Reviews;
