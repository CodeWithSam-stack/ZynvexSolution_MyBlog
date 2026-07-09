"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/lib/store";

export default function AuthInitializer() {
  const fetchUser = useAuthStore((state) => state.fetchUser);

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
