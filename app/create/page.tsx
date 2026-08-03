"use client";
import React, { useState } from "react";
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateQuote() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  const [quoteText, setQuoteText] = useState("");
  const [author, setAuthor] = useState("");
  const [errors, setErrors] = useState({ text: "", author: "" });
  const [success, setSuccess] = useState(false);

  if (isLoading) {
    return (
      <main className="flex flex-col items-center justify-center p-8 min-h-screen relative w-full">
        <span className="text-gray-500 font-medium text-lg">Loading...</span>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex flex-col items-center justify-center p-8 min-h-screen relative w-full">
        <h1 className="text-3xl font-bold mb-4 text-red-500">Access Denied</h1>
        <p className="text-lg mb-6 dark:text-gray-300">You must be logged in to create a new quote.</p>
        <Link href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition-colors text-white rounded-md font-bold">
          Go Back Home
        </Link>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let isValid = true;
    const newErrors = { text: "", author: "" };

    if (!quoteText.trim()) {
      newErrors.text = "Quote text is required.";
      isValid = false;
    } else if (quoteText.trim().length < 10) {
      newErrors.text = "Quote must be at least 10 characters long.";
      isValid = false;
    }

    if (!author.trim()) {
      newErrors.author = "Author name is required.";
      isValid = false;
    } else if (author.trim().length < 3) {
      newErrors.author = "Author name must be at least 3 characters long.";
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      setSuccess(true);
      setQuoteText("");
      setAuthor("");
      
      setTimeout(() => {
        router.push("/");
      }, 2000);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center p-8 md:p-16 min-h-screen relative w-full">
      <div className="absolute top-6 right-6">
        <Link href="/" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
          Back to Home
        </Link>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center mt-12 md:mt-0">Create New Quote</h1>

      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
        
        <div className="mb-6">
          <label htmlFor="quoteText" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Quote Text</label>
          <textarea 
            id="quoteText"
            value={quoteText}
            onChange={(e) => setQuoteText(e.target.value)}
            rows={4}
            required
            minLength={10}
            className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 ${errors.text ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'}`}
            placeholder="Write your quote here (min 10 characters)..."
          />
          {errors.text && <p className="text-red-500 text-sm mt-2 font-medium">{errors.text}</p>}
        </div>

        <div className="mb-6">
          <label htmlFor="author" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Author</label>
          <input 
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            minLength={3}
            className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 ${errors.author ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'}`}
            placeholder="e.g. Albert Einstein (min 3 characters)"
          />
          {errors.author && <p className="text-red-500 text-sm mt-2 font-medium">{errors.author}</p>}
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-center font-bold">
            Quote successfully created! Redirecting...
          </div>
        )}

        <button 
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-sm"
        >
          Create Quote
        </button>
      </form>
    </main>
  );
}