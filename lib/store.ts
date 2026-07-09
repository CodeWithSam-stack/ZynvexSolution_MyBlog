"use client";

// This is our global "auth store" using Zustand.
//
// Why do we need this? Lots of components need to know "who's logged
// in right now?" — the navbar, the dashboard, the comment box. Instead
// of fetching that from the server in every single component, we fetch
// it once and store it here, and every component can just read from
// this store instantly.

import { create } from "zustand";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  bio?: string | null;
  avatarUrl?: string | null;
}

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  fetchUser: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,

  setUser: (user) => set({ user, isLoading: false }),

  fetchUser: async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      set({ user: data.user, isLoading: false });
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  logout: async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    set({ user: null });
  },
}));
