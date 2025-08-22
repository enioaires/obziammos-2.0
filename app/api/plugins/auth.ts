import { Cookie } from "elysia";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function authenticateRequest(cookies: Record<string, Cookie<string | undefined>>) {
  try {
    const sessionCookie = cookies['better-auth.session_token'];
    const token = sessionCookie?.value;

    if (!token) {
      return { authenticated: false, userId: null, user: null };
    }

    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session?.user) {
      return { authenticated: false, userId: null, user: null };
    }

    return {
      authenticated: true,
      userId: session.user.id,
      user: session.user
    };
  } catch (error) {
    console.error('Session verification failed:', error);
    return { authenticated: false, userId: null, user: null };
  }
}