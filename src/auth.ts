import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

type UserRole = "USER" | "ADMIN";

declare module "next-auth" {
  interface User {
    role?: UserRole;
  }
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: UserRole;
    };
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    role?: UserRole;
    id?: string;
  }
}

const demoUsers = [
  {
    id: "admin-1",
    name: "Administrateur",
    email: "admin@marcheanfa.ca",
    password: "admin123",
    role: "ADMIN" as UserRole,
  },
  {
    id: "user-1",
    name: "Client Démo",
    email: "client@marcheanfa.ca",
    password: "client123",
    role: "USER" as UserRole,
  },
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Courriel", type: "email" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const user = demoUsers.find((u) => u.email === email);
        if (!user) return null;

        const valid = password === user.password;
        if (!valid) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  pages: {
    signIn: "/compte",
  },
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role;
      }
      return session;
    },
  },
  secret:
    process.env.AUTH_SECRET ??
    (process.env.NODE_ENV === "development" ? "dev-auth-secret-local-only" : undefined),
});
