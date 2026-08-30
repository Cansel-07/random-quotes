"use client";

import { useTransition } from "react";
import { toggleLikeAction } from "./actions";

export interface QuoteType {
  _id: string;
  quoteText: string;
  author: string;
  createdBy: string;
  likes: number;
  likedBy: string[];
}

export default function QuoteCard({ quote, userId }: { quote: QuoteType; userId: string | null }) {
  const [isPending, startTransition] = useTransition();
  
  const isLiked = quote.likedBy?.includes(userId || "");

  const handleLike = () => {
    if (!userId) {
      alert("Please log in to like a quote.");
      return;
    }
    startTransition(() => {
      toggleLikeAction(quote._id, userId);
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 w-full relative">
      <p className="text-xl italic font-medium text-gray-800 dark:text-gray-200 mb-6 text-center">
        &quot;{quote.quoteText}&quot;
      </p>
      <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 text-right">
        — {quote.author}
      </p>
      <div className="mt-6 flex justify-center items-center gap-3">
        <button
          onClick={handleLike}
          disabled={isPending}
          className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${
            isLiked 
              ? "bg-rose-500 text-white hover:bg-rose-600 shadow-md" 
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
          } ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isLiked ? "❤️ Liked" : "🤍 Like"}
        </button>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {quote.likes || 0} Likes
        </span>
      </div>
    </div>
  );
}