import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Peak Portal",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const dummyUser = { 
          id: "1", 
          email: "student@uoc.lk", 
          password: await bcrypt.hash("password123", 10), // Hashed
          role: "STUDENT" 
        };

        if (credentials?.email === dummyUser.email && 
            await bcrypt.compare(credentials!.password, dummyUser.password)) {
          return dummyUser;
        }
        return null;
      }
    })
  ],
  pages: {
    signIn: '/auth/signin',
  },
  session: { strategy: "jwt" }
});

export { handler as GET, handler as POST };