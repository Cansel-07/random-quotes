"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";

const quoteSchema = z.object({
  quoteText: z.string().trim().min(10, { message: "Quote must be at least 10 characters long." }),
  author: z.string().trim().min(3, { message: "Author must be at least 3 characters long." }),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export default function CreateQuotePage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: QuoteFormValues) => {
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        router.refresh(); 
        router.push("/"); 
      } else {
        console.error("Failed to save quote");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center p-8 min-h-screen relative w-full">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">Add a New Quote</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
        
        <div className="mb-4">
          <label htmlFor="quoteText" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Quote Text</label>
          <textarea
            id="quoteText"
            rows={4}
            {...register("quoteText")}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:border-gray-600 outline-none"
            placeholder="Write your quote here..."
          />
          {errors.quoteText && (
            <p className="text-red-500 text-sm mt-2 font-medium">{errors.quoteText.message}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="author" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Author</label>
          <input
            type="text"
            id="author"
            {...register("author")}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:border-gray-600 outline-none"
            placeholder="Author name"
          />
          {errors.author && (
            <p className="text-red-500 text-sm mt-2 font-medium">{errors.author.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Submit Quote"}
        </button>
      </form>
    </main>
  );
}