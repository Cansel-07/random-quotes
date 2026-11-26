"use client";
import React, { createContext, useState, useContext, ReactNode } from "react";
import { initialQuotes as defaultQuotes, type Quote } from "./quotes";

interface QuotesContextType {
  quotes: Quote[];
  currentIndex: number;
  handleNextQuote: () => void;
  handleLike: () => void;
}

const QuotesContext = createContext<QuotesContextType | undefined>(undefined);

export function QuotesProvider({
  children,
  initialQuotes = defaultQuotes,
}: {
  children: ReactNode;
  initialQuotes?: Quote[];
}) {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const handleNextQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentIndex(randomIndex);
  };

  const handleLike = () => {
    setQuotes((prevQuotes) => {
      const newQuotes = [...prevQuotes];
      newQuotes[currentIndex] = {
        ...newQuotes[currentIndex],
        likeCount: newQuotes[currentIndex].likeCount + 1
      };
      return newQuotes;
    });
  };

  return (
    <QuotesContext.Provider value={{ quotes, currentIndex, handleNextQuote, handleLike }}>
      {children}
    </QuotesContext.Provider>
  );
}

export const useQuotes = () => {
  const context = useContext(QuotesContext);
  if (context === undefined) {
    throw new Error("useQuotes must be used within a QuotesProvider");
  }
  return context;
};