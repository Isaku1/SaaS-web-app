import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-muted px-4">
      <Card className="w-full max-w-md p-7">
        <Logo />
        <h1 className="mt-8 text-3xl font-semibold">Create your workspace</h1>
        <p className="mt-2 text-muted-foreground">Start with templates, uploads, and AI-assisted drafts.</p>
        <form className="mt-6 space-y-4">
          <Input placeholder="Full name" autoComplete="name" />
          <Input type="email" placeholder="Email" autoComplete="email" />
          <Input type="password" placeholder="Password" autoComplete="new-password" />
          <Button className="w-full" formAction="/dashboard">Create account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link className="text-foreground underline" href="/login">Sign in</Link>
        </p>
      </Card>
    </main>
  );
}
