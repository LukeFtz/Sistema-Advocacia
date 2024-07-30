export { auth as middleware } from "@/root/auth";
// import { auth } from "@/root/auth";
// import { LINK_AUTH_SIGNIN } from "../utilities/constants";

// export default auth((req) => {
//   if (!req.auth && req.nextUrl.pathname !== LINK_AUTH_SIGNIN) {
//     const newUrl = new URL(LINK_AUTH_SIGNIN, req.nextUrl.origin);
//     return Response.redirect(newUrl);
//   }
//   const newUrl = new URL(req.nextUrl.origin);
//   return Response.redirect(newUrl);
// });

export const config = {
  matcher: ["/((?!api|api/auth/token|_next/static|_next/image|favicon.ico).*)"],
};
