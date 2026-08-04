"use client";
import React, { useState } from "react";
import { useUser } from '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuotes } from '../QuotesContext';

export default function CreateQuote() {
  const { user, isLoading } = useUser();
  const { addQuote } = useQuotes();
  const router = useRouter();

  const [quoteText, setQuoteText] = useState("");
  const [author, setAuthor] = useState("");
  const [errors, setErrors] = useState({ text: "", author: "" });
  const [success, setSuccess] = useState(false);

  if (isLoading) return <main className="flex justify-center p-8">Loading...</main>;
  if (!user) return <main className="flex justify-center p-8">Access Denied</main>;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let isValid = true;
    const newErrors = { text: "", author: "" };

    if (quoteText.trim().length < 10) { newErrors.text = "Min 10 characters."; isValid = false; }
    if (author.trim().length < 3) { newErrors.author = "Min 3 characters."; isValid = false; }
    setErrors(newErrors);

    if (isValid && user.sub) {
      setSuccess(true);
      addQuote({ text: quoteText, author, userId: user.sub }); 
      setQuoteText(""); setAuthor("");
      setTimeout(() => router.push("/"), 2000);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center p-8 min-h-screen">
      <Link href="/" className="mb-8 text-blue-600 font-bold hover:underline">Back to Home</Link>
      <h1 className="text-3xl font-bold mb-8 text-center">Create New Quote</h1>
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <div className="mb-6">
          <label className="block text-sm font-bold mb-2">Quote Text</label>
          <textarea 
            value={quoteText} onChange={(e) => setQuoteText(e.target.value)} required minLength={10} rows={4}
            className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700 dark:text-white"
          />
          {errors.text && <p className="text-red-500 text-sm mt-2">{errors.text}</p>}
        </div>
        <div className="mb-6">
          <label className="block text-sm font-bold mb-2">Author</label>
          <input 
            type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required minLength={3}
            className="w-full px-4 py-2 rounded-lg border dark:bg-gray-700 dark:text-white"
          />
        </div>
        {success && <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg font-bold">Successfully created! Redirecting...</div>}
        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg">Create Quote</button>
      </form>
    </main>
  );
}