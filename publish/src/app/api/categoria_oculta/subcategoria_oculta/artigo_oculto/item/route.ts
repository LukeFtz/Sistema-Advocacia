import { auth } from "@/root/auth";
import { logger } from "@/root/utilities/functions/utils";
import {
  HIDDEN_ARTIGO_END_POINT,
  LINK_AUTH_SIGNIN,
} from "@/utilities/constants";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const res = await fetch(
      process.env.API_HOST + HIDDEN_ARTIGO_END_POINT + id,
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
      pathname: HIDDEN_ARTIGO_END_POINT,
    });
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
      process.env.API_HOST + HIDDEN_ARTIGO_END_POINT + id + "/",
      {
        method: "PATCH",
        headers: {
          Authorization: "Token " + session.user.access_token,
        },
        body: auxBody,
      }
    );
    if (res.status === 401 || res.status === 403) {
      console.log("Error: " + res.status);
      return Response.json(null);
    }
    const data = await res.json();
    logger.info("API Request: Success", {
      application: "Publish web app",
      pathname: HIDDEN_ARTIGO_END_POINT,
    });
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const res = await fetch(
      process.env.API_HOST + HIDDEN_ARTIGO_END_POINT + id + "/",
      {
        headers: {
          Authorization: "Token " + session.user.access_token,
        },
        method: "DELETE",
      }
    );
    if (res.status === 401 || res.status === 403) {
      return Response.json(null);
    }
    const data = await res.json();
    logger.info("API Request: Success", {
      application: "Publish web app",
      pathname: HIDDEN_ARTIGO_END_POINT,
    });
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
