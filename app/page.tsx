"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuotes } from "./QuotesContext";
import { useTheme } from "./ThemeContext";
import QuoteCard from "./QuoteCard";

export default function Home() {
  const { user, isLoading: isAuthLoading } = useUser();
  const { quotes, isLoading: isQuotesLoading } = useQuotes();
  const { theme, toggleTheme } = useTheme();
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState<number>(0);

  const handleRandomQuote = () => {
    if (quotes && quotes.length > 1) {
      let nextIndex = Math.floor(Math.random() * quotes.length);
      while (nextIndex === currentQuoteIndex) {
        nextIndex = Math.floor(Math.random() * quotes.length);
      }
      setCurrentQuoteIndex(nextIndex);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center p-8 min-h-screen relative bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-200">
      <div className="absolute top-6 right-6 flex items-center gap-4 text-sm font-semibold">
        {isAuthLoading ? (
          <span>Loading Auth...</span>
        ) : user ? (
          <>
            <span className="text-gray-600 dark:text-gray-300">
              Welcome, {user.email}
            </span>
            <Link href="/create" className="text-green-600 dark:text-green-400 hover:underline">
              Create Quote
            </Link>
            <a href="/api/auth/logout" className="text-red-500 hover:underline">
              Logout
            </a>
          </>
        ) : (
          <a href="/api/auth/login" className="text-blue-600 dark:text-blue-400 hover:underline">
            Log in / Sign up
          </a>
        )}

        <button
          onClick={toggleTheme}
          className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <h1 className="text-4xl font-extrabold mb-8 text-center">
        Random Quote Generator
      </h1>

      {isQuotesLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Loading quotes from database...</p>
      ) : quotes && quotes.length > 0 ? (
        <div className="w-full max-w-lg flex flex-col items-center gap-6">
          <QuoteCard quote={quotes[currentQuoteIndex]} />

          <button
            onClick={handleRandomQuote}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all"
          >
            Show Random Quote
          </button>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No quotes available in database.</p>
          {user && (
            <Link
              href="/create"
              className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              Add First Quote
            </Link>
          )}
        </div>
      )}
    </main>
  );
}