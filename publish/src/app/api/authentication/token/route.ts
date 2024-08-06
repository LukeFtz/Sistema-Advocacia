import { AUTH_END_POINT } from "@/utilities/constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const res = await fetch(process.env.API_HOST + AUTH_END_POINT, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
}
