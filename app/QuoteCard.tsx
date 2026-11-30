"use client";
import { useQuotes } from "./QuotesContext";

export default function QuoteCard() {
  const { quotes, currentIndex, handleLike } = useQuotes();
  const quoteData = quotes[currentIndex];

  return (
    <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl max-w-lg w-full mx-auto text-center bg-white dark:bg-gray-800 shadow-md transition-colors duration-300">
      <p className="text-xl md:text-2xl italic text-gray-800 dark:text-gray-200">
        &quot;{quoteData.quote}&quot;
      </p>
      <p className="font-bold text-gray-500 dark:text-gray-400 mt-4">
        - {quoteData.author}
      </p>
      
      <div className="mt-6 flex justify-center items-center gap-4">
        <button 
          onClick={handleLike}
          aria-label="Like Quote"
          className="px-4 py-2 cursor-pointer bg-red-500 hover:bg-red-600 text-white border-none rounded-md font-medium transition-colors"
        >
          ❤️ Like
        </button>
        <span className="font-bold text-gray-700 dark:text-gray-300">
          Likes: {quoteData.likeCount}
        </span>
      </div>
    </div>
  );
}