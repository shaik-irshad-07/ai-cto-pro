import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  Bot,
  Globe,
  Loader2,
  MessageSquare,
  Smartphone,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const perks = [
  { icon: MessageSquare, label: "AI Chat Engineer" },
  { icon: Globe, label: "Website Builder" },
  { icon: Smartphone, label: "App Builder" },
  { icon: Zap, label: "SaaS Generator" },
];

export default function LoginPage() {
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const navigate = useNavigate();

  // Force dark mode
  if (typeof document !== "undefined") {
    document.documentElement.classList.add("dark");
  }

  useEffect(() => {
    if (identity) {
      navigate({ to: "/dashboard" });
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-background flex overflow-hidden">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-primary/5 border-r border-border/40 items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl" />

        <div className="relative z-10 max-w-sm">
          <div className="flex items-center gap-2.5 mb-12">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 glow-blue">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xl font-bold text-gradient-electric">
              AI CTO Pro
            </span>
          </div>

          <h2 className="text-3xl font-bold mb-4 leading-tight">
            Build faster with
            <br />
            <span className="text-gradient-electric">AI at your side</span>
          </h2>
          <p className="text-muted-foreground mb-10 text-sm leading-relaxed">
            Your AI CTO is ready to help you generate websites, apps, and
            complete SaaS products — all from a simple description.
          </p>

          <div className="space-y-3">
            {perks.map((perk) => (
              <div
                key={perk.label}
                className="flex items-center gap-3 glass rounded-lg px-4 py-3 border border-border/30"
              >
                <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                  <perk.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-medium">{perk.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-2.5 mb-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 glow-blue">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xl font-bold text-gradient-electric">
              AI CTO Pro
            </span>
          </div>

          <div className="glass rounded-2xl border border-border/40 p-8 shadow-card-glow">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
              <p className="text-sm text-muted-foreground">
                Sign in to access your AI development workspace
              </p>
            </div>

            {/* Google Sign-In Button */}
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              variant="outline"
              className="w-full h-12 text-base font-medium border-border/60 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-100 gap-3"
              data-ocid="login.google_button"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
                  fill="#4285F4"
                />
                <path
                  d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
                  fill="#34A853"
                />
                <path
                  d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
                  fill="#FBBC05"
                />
                <path
                  d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </Button>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or</span>
              </div>
            </div>

            {/* Internet Identity Button */}
            <Button
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
              data-ocid="login.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-4 w-4" />
                  Sign in with Internet Identity
                </>
              )}
            </Button>

            {/* Security Note */}
            <p className="text-xs text-center text-muted-foreground mt-3">
              Sign in is secured by Internet Computer Identity — no passwords,
              no data leaks.
            </p>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/40">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">
                    Decentralized auth
                  </strong>{" "}
                  — Your identity is cryptographically secured on the Internet
                  Computer.
                </p>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/40">
                <div className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">No passwords</strong> —
                  Use biometrics, security keys, or device auth.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center space-y-3">
            <button
              type="button"
              onClick={() => void navigate({ to: "/admin-login" })}
              className="flex items-center justify-center gap-1.5 w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="login.admin_link"
            >
              <span>Admin Panel Login</span>
              <span className="text-muted-foreground/50">→</span>
            </button>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} AI CTO Pro · Built on{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
