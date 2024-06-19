"use client";
import React from "react";
import { REVIEWS } from "./reviews_example";
import Image from "next/image";
import DisplayRating from "./DisplayRatting";
import { formatReviewData } from "@/utilities/functions/general";

const Reviews: React.FC = () => {
  const data = formatReviewData();
  return (
    <div className="flex w-11/12 sm:w-1/2 mx-auto flex-col justify-center gap-x-3 overflow-x-hidden">
      <p className="font-cinzel text-4xl text-center">Avaliações</p>
      <p className="font-raleway text-lg sm:text-xl text-center my-4 text-custom-orange">
        Veja a opinião dos clientes sobre a equipe Nascimento & Peixoto
        Advogados
      </p>
      <div className="gap-x-2 sm:gap-x-4 px-2 grid grid-cols-3">
        {data[1].map((item, _i) => (
          <div key={_i} className="sm:w-full h-full flex flex-col">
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
          </div>
        ))}
      </div>
      <div className="w-1/5 sm:w-1/12 mx-auto flex justify-center mt-10 mb-20">
        <svg
          // width="99"
          // height="18"
          viewBox="0 0 99 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="7.5" cy="8.5" r="7.5" fill="#697AB8" />
          <circle cx="28.5" cy="8.5" r="7.5" fill="#697AB8" />
          <circle cx="50" cy="9" r="9" fill="#00205D" />
          <circle cx="70.5" cy="8.5" r="7.5" fill="#697AB8" />
          <circle cx="91.5" cy="8.5" r="7.5" fill="#697AB8" />
        </svg>
      </div>
    </div>
  );
};
export default Reviews;
