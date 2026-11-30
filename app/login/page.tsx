"use client";
import Link from "next/link";
import { useTheme } from "../ThemeContext";

export default function Login() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="flex flex-col items-center justify-center p-8 min-h-screen relative w-full">
      
      <div className="absolute top-6 right-6 flex gap-4 items-center">
        <Link href="/" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
          ← Back to Home
        </Link>
        <button 
          onClick={toggleTheme}
          aria-label="Toggle Dark Mode"
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold transition-colors"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 transition-colors mt-12 md:mt-0">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          Login / Sign Up
        </h1>
        
        <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col">
            <label htmlFor="email" className="mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input 
              type="email" 
              id="email" 
              name="email"
              required
              placeholder="Enter your email"
              className="p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex flex-col">
            <label htmlFor="password" className="mb-2 text-sm font-bold text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input 
              type="password" 
              id="password" 
              name="password"
              required
              placeholder="Enter your password"
              className="p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <button 
            type="submit"
            aria-label="Submit Form"
            className="mt-2 p-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </main>
  );
}