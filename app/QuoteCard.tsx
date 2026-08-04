/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useQuotes } from './QuotesContext';

export default function QuoteCard({ quote }: { quote: any }) {
  const { user } = useUser();
  const { updateQuote, deleteQuote } = useQuotes();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(quote?.text || '');
  
  const [likesMap, setLikesMap] = useState<{ [key: string]: number }>({});

  if (!quote) return <p className="text-center text-gray-500">No quotes available.</p>;

  const isOwner = user?.sub === quote.userId;
  
  const currentLikes = likesMap[quote._id] || 0;

  const handleLike = () => {
    setLikesMap((prev) => ({
      ...prev,
      [quote._id]: (prev[quote._id] || 0) + 1,
    }));
  };

  const handleSave = () => {
    if (newText.trim().length >= 10) {
      updateQuote(quote._id, newText);
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 w-full max-w-lg mx-auto">
      {isEditing ? (
        <div className="flex flex-col gap-4">
          <textarea 
            value={newText} 
            onChange={(e) => setNewText(e.target.value)} 
            className="w-full p-2 border rounded-md dark:bg-gray-700 dark:text-white"
            rows={3}
          />
          <div className="flex justify-center gap-4">
            <button onClick={handleSave} className="bg-green-500 text-white font-bold px-6 py-2 rounded-md hover:bg-green-600">Save</button>
            <button onClick={() => setIsEditing(false)} className="bg-gray-400 text-white font-bold px-6 py-2 rounded-md hover:bg-gray-500">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-xl italic text-gray-800 dark:text-gray-200 text-center mb-4">&quot;{quote.text}&quot;</p>
          <p className="text-sm font-medium text-gray-500 text-center mb-6">- {quote.author}</p>
        </>
      )}

      <div className="flex justify-center items-center gap-4 mt-4 border-t pt-4">
        <button onClick={handleLike} className="px-4 py-2 bg-red-500 text-white font-bold rounded-md text-sm hover:bg-red-600 transition-all">
          ❤️ Like
        </button>
        <span className="text-sm font-bold dark:text-white">Likes: {currentLikes}</span>
      </div>

      {isOwner && !isEditing && (
        <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button onClick={() => setIsEditing(true)} className="text-blue-500 text-sm font-bold hover:underline">Edit</button>
          <button onClick={() => deleteQuote(quote._id)} className="text-red-500 text-sm font-bold hover:underline">Delete</button>
        </div>
      )}
    </div>
  );
}