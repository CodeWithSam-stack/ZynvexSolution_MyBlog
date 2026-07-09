import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">
      <div className="w-16 h-16 rounded-full bg-cream dark:bg-white/5 flex items-center justify-center mb-5">
        <BookOpen size={22} className="text-sepia" />
      </div>
      <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-light mb-2">
        Page not found
      </h1>
      <p className="text-sepia text-sm mb-6 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist, or may have been
        moved.
      </p>
      <Link
        href="/"
        className="bg-rust-500 hover:bg-rust-600 text-white font-medium px-6 py-2.5 rounded-full transition-colors shadow-soft"
      >
        Back to homepage
      </Link>
    </div>
  );
}
