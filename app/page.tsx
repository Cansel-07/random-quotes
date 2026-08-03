"use client";
import QuoteCard from "./QuoteCard";
import { useQuotes } from "./QuotesContext";
import { useTheme } from "./ThemeContext";

export default function Home() {
  const { handleNextQuote } = useQuotes();
  const { theme, toggleTheme } = useTheme();

  return (
    <main style={{ padding: "50px", textAlign: "center", fontFamily: "sans-serif" }}>
      
      <button 
        onClick={toggleTheme}
        style={{ position: "absolute", top: "20px", right: "20px", padding: "10px 15px", cursor: "pointer", borderRadius: "8px", border: "1px solid #ccc", background: theme === "light" ? "#eee" : "#333", color: theme === "light" ? "#000" : "#fff", fontWeight: "bold" }}
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <h1>Random Quote Generator</h1>
      
      <QuoteCard />

      <button 
        onClick={handleNextQuote}
        style={{ marginTop: "20px", padding: "10px 20px", fontSize: "1rem", cursor: "pointer", backgroundColor: "#2ed573", color: "white", border: "none", borderRadius: "4px", fontWeight: "bold" }}
      >
        Show Random Quote
      </button>
    </main>
  );
}