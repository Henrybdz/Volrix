"use client";

import { useEffect } from "react";
import { UNLOCK_COOKIE, UNLOCK_STORAGE_KEY, parseUnlockCookie, serializeUnlocks } from "@/lib/access";

/**
 * Aligne cookie serveur et localStorage pour que le déblocage
 * d’une fiche s’applique bien à la navigation sur tous les modèles.
 */
export function UnlockSync() {
  useEffect(() => {
    try {
      const fromStorage = parseUnlockCookie(localStorage.getItem(UNLOCK_STORAGE_KEY));
      const fromCookieRaw = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${UNLOCK_COOKIE}=`))
        ?.split("=")
        .slice(1)
        .join("=");
      const fromCookie = parseUnlockCookie(
        fromCookieRaw ? decodeURIComponent(fromCookieRaw) : null,
      );

      const merged = serializeUnlocks([...fromStorage, ...fromCookie]);
      const mergedList = parseUnlockCookie(merged);

      if (mergedList.length === 0) return;

      localStorage.setItem(UNLOCK_STORAGE_KEY, merged);

      const cookieEncoded = encodeURIComponent(merged);
      const current = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${UNLOCK_COOKIE}=`))
        ?.split("=")
        .slice(1)
        .join("=");

      if (current !== cookieEncoded && current !== merged) {
        document.cookie = `${UNLOCK_COOKIE}=${cookieEncoded}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
      }
    } catch {
      // ignore
    }
  }, []);

  return null;
}
