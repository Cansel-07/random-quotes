export interface Quote {
  quote: string;
  author: string;
  likeCount: number;
}

export const initialQuotes: Quote[] = [
  {
    quote: "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
    likeCount: 0
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
    likeCount: 0
  },
  {
    quote: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford",
    likeCount: 0
  }
];