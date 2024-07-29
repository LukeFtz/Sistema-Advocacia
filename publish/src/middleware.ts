export { auth as middleware } from "@/root/auth";

export const config = {
  matcher: ["/((?!api|api/auth/token|_next/static|_next/image|favicon.ico).*)"],
};
