"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UNLOCK_STORAGE_KEY, parseUnlockCookie, serializeUnlocks } from "@/lib/access";

export function PaymentSuccessClient({
  slug,
  returnPath,
  sessionId,
  demo,
}: {
  slug: string;
  returnPath: string;
  sessionId?: string;
  demo?: boolean;
}) {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/unlock", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, sessionId, demo: Boolean(demo) }),
        });
        if (!response.ok) {
          const data = (await response.json()) as { error?: string };
          if (!cancelled) setError(data.error || "Déblocage impossible");
          return;
        }

        const existing = parseUnlockCookie(localStorage.getItem(UNLOCK_STORAGE_KEY));
        localStorage.setItem(UNLOCK_STORAGE_KEY, serializeUnlocks([...existing, slug]));
        router.replace(returnPath);
        router.refresh();
      } catch {
        if (!cancelled) setError("Erreur réseau pendant le déblocage");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, returnPath, sessionId, demo, router]);

  return (
    <div className="container-page py-20 text-center">
      <p className="text-sm font-medium text-[var(--accent)]">Paiement</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        {error ? "Échec du déblocage" : "Validation en cours…"}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[var(--muted)]">
        {error || "Nous activons l’accès à votre fiche véhicule."}
      </p>
    </div>
  );
}
