import Link from "next/link";
import { Clock, Plus, Users } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const projects = [
  { id: "new", title: "Spring launch carousel", updated: "2 minutes ago", team: "Marketing" },
  { id: "pitch", title: "Client pitch deck", updated: "Yesterday", team: "Sales" },
  { id: "brand", title: "Brand announcement", updated: "Apr 30", team: "Design" }
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-semibold">Projects</h1>
            <p className="mt-2 text-muted-foreground">Pick up right where your team left off.</p>
          </div>
          <Button asChild>
            <Link href="/editor/new"><Plus className="h-4 w-4" /> New design</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/editor/${project.id}`}>
              <Card className="overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
                <div className="aspect-[4/3] bg-muted p-5">
                  <div className="h-full rounded-3xl border bg-card p-5">
                    <div className="h-8 w-36 rounded-full bg-foreground" />
                    <div className="mt-5 h-4 w-44 rounded-full bg-slate-300" />
                    <div className="mt-3 h-4 w-28 rounded-full bg-slate-300" />
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-semibold">{project.title}</h2>
                  <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {project.updated}</span>
                    <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {project.team}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
