"use client";

import { useState } from "react";
import QuoteCard, { QuoteType } from "./QuoteCard";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";

export default function QuoteViewer({ quotes }: { quotes: QuoteType[] }) {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  
  const { user } = useUser();
  const userId = user?.sub || null;

  const handleRandomQuote = () => {
    if (quotes.length > 1) {
      let nextIndex = Math.floor(Math.random() * quotes.length);
      while (nextIndex === currentQuoteIndex) {
        nextIndex = Math.floor(Math.random() * quotes.length);
      }
      setCurrentQuoteIndex(nextIndex);
    }
  };

  if (!quotes || quotes.length === 0) {
    return (
      <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 w-full max-w-md mx-auto mt-10">
        <div className="text-6xl mb-4">📭</div>
        <h3 className="text-2xl font-bold mb-2">It&apos;s quiet here...</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-8">There are no quotes in the database yet.</p>
        {userId ? (
          <Link href="/quotes/new" className="inline-flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-8 rounded-full hover:bg-indigo-700 transition-all shadow-md">
            + Add the First Quote
          </Link>
        ) : (
          <p className="text-sm text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
            Please log in to add a quote.
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-center tracking-tight">
        Get Inspired Today.
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-10 text-center max-w-md">
        Discover powerful quotes to motivate your day. Create and share your own wisdom with the world.
      </p>
      <div className="w-full flex flex-col items-center gap-10 max-w-2xl">
        <div className="w-full transform transition-all duration-300 hover:scale-[1.02]">
          <QuoteCard quote={quotes[currentQuoteIndex]} userId={userId} />
        </div>
        <button
          onClick={handleRandomQuote}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-indigo-600 border border-transparent rounded-full hover:bg-indigo-700 shadow-md hover:-translate-y-1"
        >
          ✨ Show Another Quote
        </button>
      </div>
    </section>
  );
}