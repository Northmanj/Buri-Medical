"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = useMemo(() => searchParams.get("next") || "/admin", [searchParams]);

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) {
      toast.error("Enter the admin password.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        toast.error("Invalid password.");
        return;
      }
      toast.success("Welcome back.");
      router.replace(next);
    } catch {
      toast.error("Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-6xl px-4 py-14">
      <div className="grid w-full items-center gap-10 lg:grid-cols-2">
        <div className="hidden lg:block">
          <div className="rounded-3xl border bg-card p-10">
            <Image
              src="/logo.png"
              alt="Buri Medical & School Laboratory Supplies"
              width={260}
              height={90}
              className="h-16 w-auto object-contain"
              priority
            />
            <h1 className="mt-6 text-3xl font-semibold tracking-tight">Admin Login</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Access product management and order summaries.
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="rounded-3xl border bg-card p-8 shadow-sm">
            <div className="lg:hidden">
              <Image
                src="/logo.png"
                alt="Buri Medical & School Laboratory Supplies"
                width={220}
                height={76}
                className="h-12 w-auto object-contain"
                priority
              />
              <h1 className="mt-6 text-2xl font-semibold tracking-tight">Admin Login</h1>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-5">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="mt-1"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                You&apos;ll be redirected back to the admin dashboard after login.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

