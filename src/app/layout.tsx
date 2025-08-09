import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlayTime",
  description: "A collection of fun mini-games",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-pink-100 via-yellow-50 to-sky-100 flex flex-col font-sans text-gray-800 antialiased">
        {/* Navbar */}
        <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50 border-b border-pink-200">
          {/* Logo with dice emoji */}
          <div className="flex items-center gap-3 cursor-default select-none">
            <div className="bg-pink-100 rounded-full p-2 shadow-md flex items-center space-x-1">
              <span className="text-3xl">🎮</span>
              <span className="text-xl animate-bounce">🎲</span>
            </div>
            <div className="text-3xl font-extrabold text-pink-500 tracking-wide">
              PlayTime
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-6 text-lg font-semibold">
            <Link
              href="/"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> Home
            </Link>
            <Link
              href="/prediction"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> Prediction
            </Link>
            <Link
              href="/GuessNumber"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> GuessNumber
            </Link>
            <Link
              href="/Memory"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> Memory
            </Link>
            <Link
              href="/Jump"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> Jump
            </Link>
            <Link
              href="/Snake"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> Snake
            </Link>
            <Link
              href="/Sudoku"
              className="px-4 py-2 rounded-full text-sky-700 hover:bg-pink-100 hover:text-pink-600 transition-colors duration-300 flex items-center gap-2"
            >
              <span>🎲</span> Sudoku
            </Link>
            {/* Add other game links here */}
          </div>
        </nav>

        {/* Main content */}
        <main className="flex-grow px-4 sm:px-10 py-10">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>

        {/* Footer */}
        <footer className="bg-white text-center text-sm text-gray-600 py-4 border-t border-yellow-200 shadow-inner">
          Made with ❤️ by You — {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}