import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QuotesProvider } from "./QuotesContext";
import { ThemeProvider } from "./ThemeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Random Quotes Generator",
  description: "Lesson 31 with Context API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <QuotesProvider>
            {children}
          </QuotesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}