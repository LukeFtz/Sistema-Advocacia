import "newrelic";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Noto_Sans, Noto_Sans_Display } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import NavBar from "@/components/geral/Navbar";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/root/auth";
import logo from "public/logo.jpg";
// import newrelic from "newrelic";

config.autoAddCss = false;

const inter = Inter({ subsets: ["latin"] });

const noto_sans = Noto_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto_sans",
});
const noto_sans_display = Noto_Sans_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["600"],
  variable: "--font-noto_sans_display",
});

export const metadata: Metadata = {
  title: "Publicação NP-Advocacia",
  description: "Publicação de conteúdo",
  openGraph: {
    images: logo.src,
    title: "Publicação NP-Advocacia",
    description: "Publicação de conteúdo",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // const browserTimingHeader = newrelic.getBrowserTimingHeader({
  //   hasToRemoveScriptWrapper: true,
  // });

  if (session?.user) {
    // TODO: Look into https://react.dev/reference/react/experimental_taintObjectReference
    // filter out sensitive data before passing to client.
    session.user = {
      access_token: session.user.access_token,
      role: session.user.role,
      user_id: session.user.user_id,
      name: session.user.name,
      id: session.user.id,
    };
  }
  return (
    <html lang="en">
      <SessionProvider basePath={"/auth"} session={session}>
        <body
          className={`${inter.className} ${noto_sans.variable} ${noto_sans_display.variable}`}
        >
          <NavBar />
          {children}
        </body>
      </SessionProvider>
    </html>
  );
}
