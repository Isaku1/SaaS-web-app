import Link from "next/link";
import { ArrowRight, Check, Presentation, Sparkles, Wand2, Users } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  "Drag-and-drop design editor",
  "AI text-to-design generator",
  "Brand kit and reusable templates",
  "Shareable links and team collaboration",
  "Presentation mode for client reviews",
  "PNG, JPG, and PDF export"
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" /> Beginner-friendly design for teams
            </div>
            <h1 className="text-5xl font-semibold tracking-normal text-foreground md:text-7xl">
              Luma Canvas
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              A premium, Apple-inspired workspace for creating client-ready graphics,
              pitch decks, social posts, and brand assets without a learning curve.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="default" asChild>
                <Link href="/editor/new">
                  Open editor <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/pricing">View plans</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border bg-card p-3 shadow-soft">
              <div className="grid gap-3 rounded-[1.5rem] bg-muted p-4">
                <div className="flex items-center justify-between">
                  <div className="h-9 w-44 rounded-2xl bg-background" />
                  <div className="flex gap-2">
                    <div className="h-9 w-9 rounded-2xl bg-background" />
                    <div className="h-9 w-24 rounded-2xl bg-primary" />
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-[150px_1fr]">
                  <div className="space-y-3">
                    {["Templates", "Text", "Uploads", "Brand"].map((item) => (
                      <div key={item} className="rounded-2xl bg-background px-4 py-3 text-sm font-medium">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="aspect-[4/3] rounded-[1.4rem] bg-background p-8">
                    <div className="h-full rounded-[1.2rem] border bg-[#f7f7f8] p-8">
                      <div className="h-10 w-56 rounded-full bg-foreground" />
                      <div className="mt-5 h-5 w-72 rounded-full bg-slate-300" />
                      <div className="mt-3 h-5 w-48 rounded-full bg-slate-300" />
                      <div className="mt-16 h-24 w-24 rounded-[1.4rem] bg-[#2dd4bf]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t bg-card/50 py-16">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-3">
            {[
              { icon: Wand2, title: "AI-assisted starts", copy: "Generate polished first drafts from plain language prompts." },
              { icon: Users, title: "Built for teams", copy: "Share projects, review presentations, and keep brand assets aligned." },
              { icon: Presentation, title: "Ready to present", copy: "Switch from editing to client presentation mode in seconds." }
            ].map((feature) => (
              <Card key={feature.title} className="p-6">
                <feature.icon className="mb-5 h-8 w-8 text-primary" />
                <h2 className="text-xl font-semibold">{feature.title}</h2>
                <p className="mt-3 text-muted-foreground">{feature.copy}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid gap-4 md:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 rounded-2xl bg-muted px-4 py-3">
                <Check className="h-5 w-5 text-accent" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
