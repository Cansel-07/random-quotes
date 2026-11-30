"use client";
import QuoteCard from "./QuoteCard";
import { useQuotes } from "./QuotesContext";
import { useTheme } from "./ThemeContext";
import { useUser } from '@auth0/nextjs-auth0/client';
import Link from 'next/link';

export default function Home() {
  const { handleNextQuote } = useQuotes();
  const { theme, toggleTheme } = useTheme();
  const { user, isLoading } = useUser();

  return (
    <main className="flex flex-col items-center justify-center p-8 md:p-16 min-h-screen relative w-full">
      
      <div className="absolute top-6 right-6 flex gap-4 items-center">
        {isLoading ? (
          <span className="text-gray-500 font-medium">Loading...</span>
        ) : user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium dark:text-gray-300 hidden md:inline">
              Welcome, {user.name}
            </span>
            <Link href="/quotes/new" className="text-green-600 dark:text-green-400 font-bold hover:underline">
              Create Quote
            </Link>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/api/auth/logout" className="text-red-600 dark:text-red-400 font-bold hover:underline">
              Logout
            </a>
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-html-link-for-pages */
          <a href="/api/auth/login" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
            Login / Sign Up
          </a>
        )}

        <button 
          onClick={toggleTheme}
          aria-label="Toggle Dark Mode"
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold transition-colors"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center mt-12 md:mt-0">Random Quote Generator</h1>
      
      <QuoteCard />

      <button 
        onClick={handleNextQuote}
        aria-label="Show Random Quote"
        className="mt-8 px-6 py-3 text-lg cursor-pointer bg-green-500 hover:bg-green-600 text-white rounded-md font-bold transition-colors shadow-sm"
      >
        Show Random Quote
      </button>
    </main>
  );
}