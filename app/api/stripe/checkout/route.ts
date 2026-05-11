import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const plan = url.searchParams.get("plan") ?? "pro";
  const origin = url.origin;
  const price = plan === "pro" ? process.env.STRIPE_PRO_PRICE_ID : undefined;

  if (!price || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.redirect(`${origin}/pricing?checkout=missing_config`);
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price, quantity: 1 }],
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=cancelled`
  });

  return NextResponse.redirect(session.url ?? `${origin}/pricing`);
}
