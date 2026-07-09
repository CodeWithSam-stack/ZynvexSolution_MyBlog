"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PenLine, Search, Menu, X, LogOut, LayoutDashboard, User as UserIcon } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuthStore } from "@/lib/store";

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setMenuOpen(false);
    }
  }

  async function handleLogout() {
    await logout();
    setProfileOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-sepia/15 bg-paper/85 dark:bg-paper-dark/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <span className="relative w-8 h-8 rounded-md bg-moss-500 flex items-center justify-center rotate-[-4deg] group-hover:rotate-0 transition-transform duration-300 shadow-soft">
              <span className="text-cream font-serif font-bold text-base leading-none">M</span>
            </span>
            <span className="font-serif text-xl font-semibold tracking-tight text-ink dark:text-ink-light">
              MyBlog
            </span>
          </Link>

          {/* Desktop search */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center flex-1 max-w-sm mx-8"
          >
            <div className="relative w-full">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-sepia/60"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stories..."
                className="w-full bg-white/60 dark:bg-white/5 border border-sepia/20 rounded-full pl-9 pr-4 py-1.5 text-sm placeholder:text-sepia/50 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400 transition-all"
              />
            </div>
          </form>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            {user ? (
              <>
                <Link
                  href="/dashboard/new"
                  className="flex items-center gap-1.5 bg-rust-500 hover:bg-rust-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-soft"
                >
                  <PenLine size={14} />
                  Write
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen((v) => !v)}
                    className="w-9 h-9 rounded-full bg-moss-100 dark:bg-moss-800 border border-moss-300/50 flex items-center justify-center overflow-hidden text-moss-700 dark:text-moss-200 font-serif font-semibold text-sm"
                  >
                    {user.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </button>
                  {profileOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setProfileOpen(false)}
                      />
                      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1f1b18] border border-sepia/15 rounded-xl shadow-lift py-1.5 z-20 animate-fade-up">
                        <p className="px-3.5 py-2 text-sm font-medium text-ink dark:text-ink-light truncate border-b border-sepia/10 mb-1">
                          {user.name}
                        </p>
                        <Link
                          href="/dashboard"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2 px-3.5 py-2 text-sm text-sepia hover:bg-cream dark:hover:bg-white/5 hover:text-ink dark:hover:text-ink-light"
                        >
                          <LayoutDashboard size={14} /> Dashboard
                        </Link>
                        <Link
                          href="/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2 px-3.5 py-2 text-sm text-sepia hover:bg-cream dark:hover:bg-white/5 hover:text-ink dark:hover:text-ink-light"
                        >
                          <UserIcon size={14} /> Edit Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-rust-500 hover:bg-rust-50 dark:hover:bg-rust-900/20"
                        >
                          <LogOut size={14} /> Log out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-sepia hover:text-ink dark:hover:text-ink-light transition-colors px-3 py-2"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="bg-moss-500 hover:bg-moss-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-soft"
                >
                  Join MyBlog
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-ink dark:text-ink-light"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-sepia/15 px-5 py-4 space-y-4 bg-paper dark:bg-paper-dark animate-fade-up">
          <form onSubmit={handleSearch} className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sepia/60"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stories..."
              className="w-full bg-white/60 dark:bg-white/5 border border-sepia/20 rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-moss-400/40"
            />
          </form>
          <div className="flex items-center justify-between">
            <span className="text-sm text-sepia">Theme</span>
            <ThemeToggle />
          </div>
          {user ? (
            <div className="flex flex-col gap-2 pt-2 border-t border-sepia/10">
              <Link
                href="/dashboard/new"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 justify-center bg-rust-500 text-white text-sm font-medium px-4 py-2.5 rounded-full"
              >
                <PenLine size={14} /> Write a post
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="text-center text-sm py-2 text-sepia"
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                onClick={() => setMenuOpen(false)}
                className="text-center text-sm py-2 text-sepia"
              >
                Edit Profile
              </Link>
              <button
                onClick={handleLogout}
                className="text-center text-sm py-2 text-rust-500"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 pt-2 border-t border-sepia/10">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-center text-sm py-2.5 border border-sepia/20 rounded-full text-ink dark:text-ink-light"
              >
                Log in
              </Link>
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="text-center bg-moss-500 text-white text-sm font-medium py-2.5 rounded-full"
              >
                Join MyBlog
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
