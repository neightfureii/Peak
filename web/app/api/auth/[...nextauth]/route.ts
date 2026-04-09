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
        // 1. Fetch user from your .NET API or DB
        // For now, let's use a dummy user to test your UI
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
    signIn: '/auth/signin', // We will build your legacy UI here
  },
  session: { strategy: "jwt" }
});

export { handler as GET, handler as POST };