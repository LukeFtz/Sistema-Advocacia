"use client";
import { postArticlesRating } from "@/utilities/requests/layoutRequests";
import React from "react";

const Rating: React.FC = () => {
  const postRating = async () => {
    const aux = await postArticlesRating({ article: 1, rating: 5 });
    console.log(aux);
  };
  return <button className="w-1/2 h-20 bg-black" onClick={postRating}></button>;
};

export default Rating;
