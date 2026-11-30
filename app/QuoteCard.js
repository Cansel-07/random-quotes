"use client";
import { useQuotes } from "./QuotesContext";
import { useTheme } from "./ThemeContext";

export default function QuoteCard() {
  const { quotes, currentIndex, handleLike } = useQuotes();
  const { theme } = useTheme(); 
  
  const quoteData = quotes[currentIndex];

  return (
    <div style={{ 
      border: theme === "light" ? "1px solid #ccc" : "1px solid #444", 
      padding: "20px", 
      borderRadius: "8px", 
      maxWidth: "500px", 
      margin: "20px auto", 
      textAlign: "center", 
      backgroundColor: theme === "light" ? "#fff" : "#1e1e1e", 
      color: theme === "light" ? "#333" : "#f9f9f9",
      transition: "all 0.3s ease"
    }}>
      <p style={{ fontSize: "1.2rem", fontStyle: "italic" }}>&quot;{quoteData.quote}&quot;</p>
      <p style={{ fontWeight: "bold", color: theme === "light" ? "#555" : "#aaa" }}>- {quoteData.author}</p>
      
      <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
        <button 
          onClick={handleLike}
          style={{ padding: "8px 16px", cursor: "pointer", backgroundColor: "#ff4757", color: "white", border: "none", borderRadius: "4px" }}
        >
          ❤️ Like
        </button>
        <span style={{ fontWeight: "bold" }}>Likes: {quoteData.likeCount}</span>
      </div>
    </div>
  );
}