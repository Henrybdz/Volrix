import { NextResponse } from "next/server";
import Stripe from "stripe";
import { cookies } from "next/headers";
import {
  UNLOCK_COOKIE,
  parseUnlockCookie,
  serializeUnlocks,
} from "@/lib/access";
import { getModelBySlug } from "@/lib/data";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    slug?: string;
    sessionId?: string;
    demo?: boolean;
  };
  const slug = body.slug?.trim();
  if (!slug || !getModelBySlug(slug)) {
    return NextResponse.json({ error: "Fiche invalide" }, { status: 400 });
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  if (secret && body.sessionId) {
    const stripe = new Stripe(secret);
    const session = await stripe.checkout.sessions.retrieve(body.sessionId);
    if (session.payment_status !== "paid" || session.metadata?.slug !== slug) {
      return NextResponse.json({ error: "Paiement non validé" }, { status: 402 });
    }
  } else if (secret && !body.demo) {
    return NextResponse.json({ error: "Session Stripe requise" }, { status: 400 });
  } else if (!secret && !body.demo) {
    return NextResponse.json({ error: "Mode démo requis" }, { status: 400 });
  }

  const jar = await cookies();
  const existing = parseUnlockCookie(jar.get(UNLOCK_COOKIE)?.value);
  const value = serializeUnlocks([...existing, slug]);

  const response = NextResponse.json({ ok: true, slug });
  response.cookies.set(UNLOCK_COOKIE, value, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return response;
}
