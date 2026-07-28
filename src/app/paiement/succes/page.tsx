import type { Metadata } from "next";
import { PaymentSuccessClient } from "@/components/PaymentSuccessClient";
import { createMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const metadata: Metadata = createMetadata({
  title: "Paiement confirmé",
  description: "Activation de l’accès à votre fiche Volrix.",
  path: "/paiement/succes",
  noIndex: true,
});

type Props = {
  searchParams: Promise<{
    slug?: string;
    return?: string;
    session_id?: string;
    demo?: string;
  }>;
};

export default async function PaymentSuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  if (!params.slug || !params.return) notFound();

  return (
    <PaymentSuccessClient
      slug={params.slug}
      returnPath={params.return}
      sessionId={params.session_id}
      demo={params.demo === "1"}
    />
  );
}
