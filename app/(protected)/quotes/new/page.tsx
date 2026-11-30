"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createQuoteAction } from "./actions";
import { quoteSchema, initialActionState, type QuoteFormValues } from "@/types/quote";

export default function CreateQuotePage() {
  const {
    register,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onBlur",
  });

  const [state, dispatchAction, isPending] = useActionState(
    createQuoteAction,
    initialActionState
  );

  const quoteTextError = errors.quoteText?.message ?? state.errors?.quoteText?.[0];
  const authorError = errors.author?.message ?? state.errors?.author?.[0];

  // Only show the action's form-level `message` as a banner when it isn't
  // just restating the field errors already shown next to each input.
  const showFormMessage = Boolean(state.message) && !state.errors;

  return (
    <main className="flex flex-col items-center justify-center p-8 min-h-screen relative w-full">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">Add a New Quote</h1>

      <form action={dispatchAction} className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">

        {showFormMessage && (
          <p role="alert" className="mb-4 text-red-600 dark:text-red-400 text-sm font-medium bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg px-4 py-3">
            {state.message}
          </p>
        )}

        <div className="mb-4">
          <label htmlFor="quoteText" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Quote Text</label>
          <textarea
            id="quoteText"
            rows={4}
            {...register("quoteText")}
            aria-invalid={quoteTextError ? true : undefined}
            aria-describedby={quoteTextError ? "quoteText-error" : undefined}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:border-gray-600 outline-none"
            placeholder="Write your quote here..."
          />
          {quoteTextError && (
            <p id="quoteText-error" className="text-red-500 text-sm mt-2 font-medium">{quoteTextError}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="author" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Author</label>
          <input
            type="text"
            id="author"
            {...register("author")}
            aria-invalid={authorError ? true : undefined}
            aria-describedby={authorError ? "author-error" : undefined}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:border-gray-600 outline-none"
            placeholder="Author name"
          />
          {authorError && (
            <p id="author-error" className="text-red-500 text-sm mt-2 font-medium">{authorError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50"
        >
          {isPending ? "Submitting..." : "Submit Quote"}
        </button>
      </form>
    </main>
  );
}
