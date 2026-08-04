"use client";
import React, { createContext, useState, useEffect, useContext } from 'react';

type QuoteType = {
  _id: string;
  text: string;
  author: string;
  userId: string;
};

type QuotesContextType = {
  quotes: QuoteType[];
  addQuote: (quote: { text: string; author: string; userId: string }) => Promise<void>;
  updateQuote: (id: string, text: string) => Promise<void>;
  deleteQuote: (id: string) => Promise<void>;
  isLoading: boolean;
};

const QuotesContext = createContext<QuotesContextType | undefined>(undefined);

export const QuotesProvider = ({ children }: { children: React.ReactNode }) => {
  const [quotes, setQuotes] = useState<QuoteType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshQuotes = async () => {
    try {
      const res = await fetch('/api/quotes');
      if (res.ok) {
        const data = await res.json();
        setQuotes(data);
      }
    } catch (error) {
      console.error("Database fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetch('/api/quotes')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('Failed to fetch');
      })
      .then((data) => {
        setQuotes(data);
      })
      .catch((err) => {
        console.error("Database fetch error:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const addQuote = async (quote: { text: string; author: string; userId: string }) => {
    const res = await fetch('/api/quotes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quote)
    });
    if (res.ok) await refreshQuotes();
  };

  const updateQuote = async (id: string, text: string) => {
    const res = await fetch(`/api/quotes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (res.ok) await refreshQuotes();
  };

  const deleteQuote = async (id: string) => {
    const res = await fetch(`/api/quotes/${id}`, { method: 'DELETE' });
    if (res.ok) await refreshQuotes();
  };

  return (
    <QuotesContext.Provider value={{ quotes, addQuote, updateQuote, deleteQuote, isLoading }}>
      {children}
    </QuotesContext.Provider>
  );
};

export const useQuotes = () => {
  const context = useContext(QuotesContext);
  if (!context) throw new Error('useQuotes must be used within QuotesProvider');
  return context;
};