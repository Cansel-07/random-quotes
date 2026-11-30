import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QuotesProvider } from "./QuotesContext";
import { ThemeProvider } from "./ThemeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Random Quotes Generator",
  description: "Lesson 32 with Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-screen`}>
        <ThemeProvider>
          <QuotesProvider>
            {children}
          </QuotesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}