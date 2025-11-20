import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { db } from "./lib/db";
import { compare } from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            // 1. The Logic to verify the user
            authorize: async (credentials) => {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                const user = await db.user.findUnique({
                    where: { email: credentials.email as string },
                });

                if (!user) {
                    throw new Error("User not found");
                }

                const passwordsMatch = await compare(
                    credentials.password as string,
                    user.password
                );

                if (!passwordsMatch) {
                    return null;
                }

                // Return the user object (this gets passed to the JWT callback)

                return user;
            },
        }),
    ],
    callbacks: {
        // 2. Add Role/Country to the Token (runs on login)
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.country = user.country;
                token.id = user.id;
                token.picture = null;
            }

            return token;
        },
        // 3. Add Role/Country to the Session (runs on every page load)
        async session({ session, token }) {
            if (session.user) {
                session.user.role = token.role;
                session.user.country = token.country;
                session.user.id = token.id;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login", // We will build this custom page next
    },
});
