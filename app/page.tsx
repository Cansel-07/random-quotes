import clientPromise from "@/lib/mongodb";
import Header from "./Header";
import QuoteViewer from "./QuoteViewer";
import { QuoteType } from "./QuoteCard";

export default async function Home() {
  const client = await clientPromise;
  const db = client.db();
  
  const quotesData = await db.collection("quotes").find({}).sort({ createdAt: -1 }).toArray();
  
  const serializedQuotes: QuoteType[] = quotesData.map(q => ({
    _id: q._id.toString(),
    quoteText: q.quoteText || q.quote || "No quote text",
    author: q.author,
    createdBy: q.createdBy,
    likes: q.likes || 0,
    likedBy: q.likedBy || [],
  })) as QuoteType[];

  return (
    <main className="flex flex-col min-h-screen transition-colors duration-300 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100">
      <Header />
      <QuoteViewer quotes={serializedQuotes} />
    </main>
  );
}