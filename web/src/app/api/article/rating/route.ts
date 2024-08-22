import { headers } from "next/headers";
import { ratingData, ratingReq, ratingRes } from "@/utilities/types";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const body: ratingData = await req.json();
  const headersList = headers();
  const ip = req.headers.get("x-forwarded-for");
  // const ip = headers().get("x-real-ip");
  // const ip = headers().get("x-forwarded-for");
  // console.log(ip);
  const bodyReq: ratingReq = {
    ipaddress: ip + "",
    article: body.article,
    rating: body.rating,
  };
  let resData: ratingRes | null = null;
  if (process.env.API_HOST && process.env.RATING_END_POINT) {
    const response = await fetch(
      process.env.API_HOST + process.env.RATING_END_POINT,
      {
        cache: "no-cache",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bodyReq),
        method: "POST",
      }
    );
    resData = await response.json();
    // console.log(resData);
  }
  return new Response(resData ? JSON.stringify(resData) : null);
}
