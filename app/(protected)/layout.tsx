"use client";

import { useUser } from "@auth0/nextjs-auth0/client";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 font-medium">Checking authentication...</p>
      </div>
    );
  }

  if (!user) {
    if (typeof window !== "undefined") {
      window.location.assign("/api/auth/login");
    }
    return null;
  }

  return <>{children}</>;
}