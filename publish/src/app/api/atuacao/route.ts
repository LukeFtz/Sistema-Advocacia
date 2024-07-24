import {
  FULL_ATUACAO_END_POINT,
  LIST_ATUACAO_END_POINT,
} from "@/utilities/constants";
import { NextRequest } from "next/server";

export async function GET() {
  try {
    const res = await fetch(process.env.API_HOST + LIST_ATUACAO_END_POINT, {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auxBody = await req.formData();
    const res = await fetch(process.env.API_HOST + FULL_ATUACAO_END_POINT, {
      method: "POST",
      body: auxBody,
    });
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
