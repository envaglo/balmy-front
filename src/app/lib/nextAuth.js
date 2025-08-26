import GoogleProvider from "next-auth/providers/google";
import { cookies } from "next/headers";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const optionsAuth = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_SECRET_ID,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      return {
        ...session,
        user: {
          id: token.sub,
          name: session.user.name,
          email: session.user.email,
        },
      };
    },
    async signIn({ user }) {
      try {
        let response = await fetch(
          `${API_URL}/auth/third-part-auth`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              user: [
                {
                  id: user.id,
                  name: user.name,
                  email: user.email,
                },
              ],
            }),
          }
        );

        if (!response.ok) {
          console.error(
            "Failed to authenticate with backend:",
            await response.text()
          );
          return false;
        }
        const data = await response.json(); 
        cookies().set("frada-token", data?.access_token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: 60 * 60 * 24 * 7,
        });
        return true;
      } catch (error) {
        console.error("Error sending data:", error);
        return false;
      }
    },
  },
};
