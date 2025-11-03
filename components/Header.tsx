"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-primary">ScaffoldGen</h1>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/features" className="hover:text-primary">Features</Link>
          <Link href="/docs" className="hover:text-primary">Docs</Link>
          <Link href="/about" className="hover:text-primary">About</Link>
          <Link href="/global-users" className="hover:text-primary">Users</Link>

          <Link
            href="/latest-download"
            className="px-4 py-2 bg-primary text-white rounded hover:opacity-90"
          >
            Download
          </Link>
        </nav>
      </div>
    </header>
  );
}
