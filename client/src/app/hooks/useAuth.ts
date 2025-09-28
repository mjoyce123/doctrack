"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function useAuth(redirectTo: string, requireAuth = true) {
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/me`, {
          credentials: "include",
          cache: "no-store", 
        });

        if (requireAuth && res.status === 401) {
          router.replace("/login"); 
          return;
        }

        if (!requireAuth && res.status === 200) {
          router.replace(redirectTo || "/registrar"); 
        }
      } catch (err) {
        console.error("Auth check failed", err);
        if (requireAuth) router.replace("/login");
      }
    }

    checkAuth();
  }, [router, redirectTo, requireAuth]);
}
