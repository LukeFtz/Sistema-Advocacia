import Credentials from "next-auth/providers/credentials";
import type { NextAuthConfig, User } from "next-auth";
import { userAuth } from "./utilities/functions/requests";
import { AUTH_END_POINT, LINK_AUTH_SIGNIN } from "./utilities/constants";

// export default { providers: [Credentials] } satisfies NextAuthConfig;
export default {
  providers: [
    Credentials({
      name: "credentials",
      id: "credentials",
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        username: {},
        password: {},
      },
      authorize: async (credentials) => {
        try {
          let user: User | null = null;

          // const { username, password } = await signInSchema.parseAsync(
          //   credentials
          // );
          // logic to verify if the user exists
          // user = await userAuth({
          //   username,
          //   password,
          // });

          user = await userAuth({
            username: credentials.username + "",
            password: credentials.password + "",
          });

          if (user) {
            // return user object with their profile data

            return user;
          }

          // if (!user) {
          // No user found, so this is their first attempt to login
          // meaning this is also the place you could do registration
          // throw LINK_AUTH_SIGNIN
          throw new Error("Provided credentials are invalid.");
          // }
        } catch (error) {
          console.log("error");
          console.log(error);
          // Return `null` to indicate that the credentials are invalid
          return null;
          // }
        }
      },
    }),
  ],
  debug: process.env.NODE_ENV === "development" ? true : false,
  session: {
    strategy: "jwt",
  },
  basePath: AUTH_END_POINT,
  // basePath: "/auth",
  callbacks: {
    authorized: async ({ auth }) => {
      // Logged in users are authenticated, otherwise redirect to login page
      if (!auth) {
        return false;
      }
      return !!auth;
    },
    async signIn({ user, account, profile, email, credentials }) {
      if (user && user.access_token) {
        return true;
      }
      return false;
    },
    async redirect({ url, baseUrl }) {
      return baseUrl;
    },
    async session({ session, token }) {
      if (
        token.sub &&
        session.user &&
        token.access_token &&
        token.user_id &&
        token.role
      ) {
        session.user.id = token.sub;
        session.user.access_token = token.access_token + "";
        session.user.user_id = Number(token.user_id);
        session.user.role = token.role as ("Administrativo" | "Publicacao")[];
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.access_token = user.access_token;
        token.user_id = user.user_id;
        token.role = user.role;
        // token.id = account.id_token;
      }
      return token;
    },
  },
  pages: {
    signIn: LINK_AUTH_SIGNIN,
    error: LINK_AUTH_SIGNIN,
  },
} satisfies NextAuthConfig;
