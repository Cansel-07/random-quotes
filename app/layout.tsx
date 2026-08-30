import { UserProvider } from '@auth0/nextjs-auth0/client';
import { ThemeProvider } from './ThemeContext';
import "./globals.css";

export const metadata = {
  title: "Random Quotes Generator",
  description: "Discover, create, and share powerful motivational quotes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
        <UserProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  );
}