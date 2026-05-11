import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "$0",
    href: "/signup",
    features: ["5 projects", "Starter templates", "PNG export", "Personal workspace"]
  },
  {
    name: "Pro",
    price: "$16",
    href: "/api/stripe/checkout?plan=pro",
    features: ["Unlimited projects", "Brand kit", "AI tools", "PDF export", "Team sharing"]
  }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-16">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-semibold">Simple plans for simple design.</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free, then upgrade when your clients and team need premium exports, AI tools, and collaboration.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {plans.map((plan) => (
            <Card key={plan.name} className="p-7">
              <h2 className="text-2xl font-semibold">{plan.name}</h2>
              <div className="mt-4 text-5xl font-semibold">{plan.price}<span className="text-base text-muted-foreground">/mo</span></div>
              <Button asChild className="mt-6 w-full" variant={plan.name === "Free" ? "secondary" : "default"}>
                <Link href={plan.href}>Choose {plan.name}</Link>
              </Button>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="h-4 w-4 text-accent" /> {feature}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
