import { auth } from "@/root/auth";
import {
  FULL_ATUACAO_END_POINT,
  LINK_AUTH_SIGNIN,
  LIST_DIRETRIZ_END_POINT,
} from "@/utilities/constants";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const atuacao = searchParams.get("atuacao");
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_DIRETRIZ_END_POINT + "?atuacao=" + atuacao,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + session.user.access_token,
        },
        cache: "no-store",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return Response.json(null);
    }
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const auxBody = await req.formData();
    const res = await fetch(process.env.API_HOST + LIST_DIRETRIZ_END_POINT, {
      method: "POST",
      headers: {
        Authorization: "Token " + session.user.access_token,
      },
      body: auxBody,
    });
    if (res.status === 401 || res.status === 403) {
      return Response.json(null);
    }
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const auxBody = await req.formData();
    const res = await fetch(
      process.env.API_HOST + FULL_ATUACAO_END_POINT + id + "/",
      {
        method: "PATCH",
        headers: {
          Authorization: "Token " + session.user.access_token,
        },
        body: auxBody,
      }
    );
    if (res.status === 401 || res.status === 403) {
      return Response.json(null);
    }
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
