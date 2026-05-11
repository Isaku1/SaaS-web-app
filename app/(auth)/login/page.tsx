import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-muted px-4">
      <Card className="w-full max-w-md p-7">
        <Logo />
        <h1 className="mt-8 text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-muted-foreground">Sign in to continue designing.</p>
        <form className="mt-6 space-y-4">
          <Input type="email" placeholder="Email" autoComplete="email" />
          <Input type="password" placeholder="Password" autoComplete="current-password" />
          <Button className="w-full" formAction="/dashboard">Sign in</Button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here? <Link className="text-foreground underline" href="/signup">Create an account</Link>
        </p>
      </Card>
    </main>
  );
}
