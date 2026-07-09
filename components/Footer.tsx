import Link from "next/link";
import { Feather } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-[2] border-t border-sepia/15 mt-24">
      <div className="max-w-6xl mx-auto px-5 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sepia">
            <Feather size={15} />
            <span className="text-sm">
              Written, built, and kept online by{" "}
              <span className="text-ink dark:text-ink-light font-medium">
                you
              </span>
              .
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-sepia">
            <Link href="/" className="hover:text-ink dark:hover:text-ink-light transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-ink dark:hover:text-ink-light transition-colors">
              About
            </Link>
            <Link href="/register" className="hover:text-ink dark:hover:text-ink-light transition-colors">
              Start writing
            </Link>
          </div>
        </div>
        <div className="paper-divider mt-8 mb-6" />
        <p className="text-xs text-sepia/70 text-center">
          MyBlog — a personal blogging platform built with Next.js, built to be read, edited, and made your own.
        </p>
      </div>
    </footer>
  );
}
