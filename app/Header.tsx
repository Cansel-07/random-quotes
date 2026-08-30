"use client";

import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useTheme } from "./ThemeContext";

export default function Header() {
  const { user, isLoading: isAuthLoading } = useUser();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="w-full flex flex-col sm:flex-row items-center justify-between p-6 max-w-6xl mx-auto gap-4">
      <div className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
        ✨ QuoteGen
      </div>
      <nav className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium">
        {isAuthLoading ? (
          <span className="animate-pulse text-gray-500">Loading Auth...</span>
        ) : user ? (
          <div className="flex items-center gap-4 bg-white/60 dark:bg-gray-800/60 px-5 py-2.5 rounded-full shadow-sm backdrop-blur-md border border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-300 hidden sm:inline">
              Hello, <span className="font-semibold">{user.email}</span>
            </span>
            <Link href="/quotes/new" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors">
              + Add Quote
            </Link>
            <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/api/auth/logout" className="text-rose-500 hover:text-rose-700 transition-colors">
              Logout
            </a>
          </div>
        ) : (
          <div className="bg-white/60 dark:bg-gray-800/60 px-5 py-2.5 rounded-full shadow-sm backdrop-blur-md border border-gray-200 dark:border-gray-700">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/api/auth/login" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors">
              Log in / Sign up
            </a>
          </div>
        )}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm transition-all focus:outline-none"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </nav>
    </header>
  );
}