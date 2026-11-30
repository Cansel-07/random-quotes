"use client";
import { createContext, useState, useContext } from "react";
import { initialQuotes } from "./quotes";

const QuotesContext = createContext();

export function QuotesProvider({ children }) {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [currentIndex, setCurrentIndex] = useState(0);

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

export const useQuotes = () => useContext(QuotesContext);