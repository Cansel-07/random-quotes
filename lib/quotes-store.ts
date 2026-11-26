import { initialQuotes, type Quote } from "@/app/quotes";

// A quote created by a signed-in user. It uses the app's Quote model
// and records the creator's Auth0 user id (user.sub), taken only from the server session.
export interface StoredQuote extends Quote {
  id: string;
  userId: string;
  createdAt: string;
}

// In-memory server-side store. It is kept on globalThis so dev hot-reloads do not wipe it.
// Note: the data resets when the server restarts. Replace this module with a database later.
const globalStore = globalThis as unknown as { __quotes?: StoredQuote[] };
const createdQuotes: StoredQuote[] = (globalStore.__quotes ??= []);

export async function getQuotes(): Promise<Quote[]> {
  return [
    ...initialQuotes,
    ...createdQuotes.map(({ quote, author, likeCount }) => ({ quote, author, likeCount })),
  ];
}

export async function createQuote(
  data: Pick<Quote, "quote" | "author">,
  userId: string,
): Promise<StoredQuote> {
  const stored: StoredQuote = {
    id: crypto.randomUUID(),
    quote: data.quote,
    author: data.author,
    likeCount: 0,
    userId,
    createdAt: new Date().toISOString(),
  };
  createdQuotes.push(stored);
  return stored;
}
