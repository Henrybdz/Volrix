import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getModelBySlug } from "@/lib/data";
import { UNLOCK_PRICE_EUR } from "@/lib/access";
import { SITE_URL } from "@/lib/seo";

export async function POST(request: Request) {
  const body = (await request.json()) as { slug?: string; returnPath?: string };
  const slug = body.slug?.trim();
  if (!slug) {
    return NextResponse.json({ error: "Slug manquant" }, { status: 400 });
  }

  const model = getModelBySlug(slug);
  if (!model) {
    return NextResponse.json({ error: "Modèle introuvable" }, { status: 404 });
  }

  const returnPath =
    body.returnPath ||
    `/bmw/${encodeURIComponent(model.generation_code)}/${encodeURIComponent(model.modele)}?slug=${slug}`;

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({
      mode: "demo",
      checkoutUrl: `/paiement/succes?slug=${encodeURIComponent(slug)}&return=${encodeURIComponent(returnPath)}&demo=1`,
    });
  }

  const stripe = new Stripe(secret);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${SITE_URL}/paiement/succes?slug=${encodeURIComponent(slug)}&return=${encodeURIComponent(returnPath)}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE_URL}/debloquer?slug=${encodeURIComponent(slug)}&return=${encodeURIComponent(returnPath)}&canceled=1`,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: Math.round(UNLOCK_PRICE_EUR * 100),
          product_data: {
            name: `Fiche Volrix — BMW ${model.generation_code} ${model.modele}`,
            description: "Accès complet à la fiche véhicule sélectionnée",
          },
        },
      },
    ],
    metadata: { slug },
  });

  return NextResponse.json({ mode: "stripe", checkoutUrl: session.url });
}
