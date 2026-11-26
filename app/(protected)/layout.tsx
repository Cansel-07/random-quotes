import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";

// Server-side guard: the session is read on the server from the encrypted
// Auth0 cookie before any protected page renders.
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth0.getSession();

  if (!session?.user) {
    redirect("/auth/login?returnTo=/quotes/new");
  }

  return <>{children}</>;
}
