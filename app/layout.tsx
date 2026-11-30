import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QuotesProvider } from "./QuotesContext";
import { ThemeProvider } from "./ThemeContext";
import { UserProvider } from '@auth0/nextjs-auth0/client';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Random Quotes Generator",
  description: "Lesson 34 with Auth0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-screen`}>
        <UserProvider>
          <ThemeProvider>
            <QuotesProvider>
              {children}
            </QuotesProvider>
          </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  );
}