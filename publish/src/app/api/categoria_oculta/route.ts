import { auth } from "@/root/auth";
import { logger } from "@/root/utilities/functions/utils";
import {
  LINK_AUTH_SIGNIN,
  LIST_HIDDEN_CATEGORIA_END_POINT,
} from "@/utilities/constants";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_HIDDEN_CATEGORIA_END_POINT,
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
    logger.info("API Request: Success", {
      application: "Publish web app",
      pathname: LIST_HIDDEN_CATEGORIA_END_POINT,
    });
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
    const res = await fetch(
      process.env.API_HOST + LIST_HIDDEN_CATEGORIA_END_POINT,
      {
        method: "POST",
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
    logger.info("API Request: Success", {
      application: "Publish web app",
      pathname: LIST_HIDDEN_CATEGORIA_END_POINT,
    });
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
