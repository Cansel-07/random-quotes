"use client";

import { useActionState } from "react";

import { createQuoteAction, ActionState } from "./actions";


const initialState: ActionState = {
  message: "",
  errors: {},
};

export default function CreateQuotePage() {
  const [state, formAction, isPending] = useActionState(createQuoteAction, initialState);

  return (
    <main className="flex flex-col items-center justify-center p-8 min-h-screen relative w-full">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">Add a New Quote</h1>

      <form action={formAction} className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
        
        <div className="mb-4">
          <label htmlFor="quoteText" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Quote Text</label>
          <textarea
            id="quoteText"
            name="quoteText"
            rows={4}
            aria-describedby="quoteText-error"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:border-gray-600 outline-none"
            placeholder="Write your quote here..."
          ></textarea>
          {state?.errors?.quoteText && (
            <p id="quoteText-error" className="text-red-500 text-sm mt-2 font-medium">
              {state.errors.quoteText[0]}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="author" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            aria-describedby="author-error"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:border-gray-600 outline-none"
            placeholder="Author name"
          />
          {state?.errors?.author && (
            <p id="author-error" className="text-red-500 text-sm mt-2 font-medium">
              {state.errors.author[0]}
            </p>
          )}
        </div>

        {state?.message && (
          <p className="text-red-500 text-sm mb-4 font-bold text-center">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Submitting..." : "Submit Quote"}
        </button>
      </form>
    </main>
  );
}