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
    <main className="flex flex-col min-h-screen transition-colors duration-300 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100">
      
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
              <Link href="/create" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors">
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
            className="p-2.5 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            aria-label="Toggle Dark Mode"
            title="Toggle Theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </nav>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-center tracking-tight">
          Get Inspired Today.
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-10 text-center max-w-md">
          Discover powerful quotes to motivate your day. Create and share your own wisdom with the world.
        </p>

        {isQuotesLoading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 dark:text-gray-400 animate-pulse">Loading amazing quotes...</p>
          </div>
        ) : quotes && quotes.length > 0 ? (
          <div className="w-full flex flex-col items-center gap-10 max-w-2xl">
            <div className="w-full transform transition-all duration-300 hover:scale-[1.02]">
              <QuoteCard quote={quotes[currentQuoteIndex]} />
            </div>

            <button
              onClick={handleRandomQuote}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-indigo-600 border border-transparent rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 shadow-[0_4px_14px_0_rgb(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] hover:-translate-y-1"
            >
              ✨ Show Another Quote
            </button>
          </div>
        ) : (
          <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 w-full max-w-md">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold mb-2">It&apos;s quiet here...</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">There are no quotes in the database yet.</p>
            {user ? (
              <Link
                href="/create"
                className="inline-flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-8 rounded-full hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                + Add the First Quote
              </Link>
            ) : (
              <p className="text-sm text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                Please log in to add a quote.
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}