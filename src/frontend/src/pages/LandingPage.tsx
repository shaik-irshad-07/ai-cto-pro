import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Code2,
  Copy,
  Globe,
  MessageSquare,
  Shield,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  {
    icon: MessageSquare,
    title: "AI Chat Engineer",
    description:
      "Chat with an advanced AI engineer. Get code, architecture advice, and debugging help instantly.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: Globe,
    title: "Website Builder",
    description:
      "Describe your website and get a complete, production-ready frontend + backend scaffold in seconds.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: Copy,
    title: "Website Cloner",
    description:
      "Paste any URL. AI recreates and improves the layout with modern code and best practices.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    icon: Smartphone,
    title: "App Builder",
    description:
      "Generate React, Next.js, or React Native apps with complete folder structure and setup guides.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    icon: Zap,
    title: "SaaS Generator",
    description:
      "Turn your idea into a full SaaS — DB schema, REST API, auth, Stripe payments, and dashboard.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
  {
    icon: BarChart3,
    title: "Project Manager",
    description:
      "Save, organize, and revisit all your generated projects. Download code or deploy instantly.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    priceINR: "₹0",
    period: "forever",
    description: "Get started with AI-powered development",
    features: [
      "10 AI chat messages/day",
      "3 website generations/month",
      "1 app build/month",
      "Basic code export",
      "Community support",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    priceINR: "₹2,499",
    period: "per month",
    description: "Unlimited AI development power",
    features: [
      "Unlimited AI chat messages",
      "Unlimited website generations",
      "Unlimited app builds",
      "SaaS generator access",
      "Full code download + deploy",
      "Priority support",
      "Admin dashboard",
    ],
    cta: "Start Pro Trial",
    highlight: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [pricingCurrency, setPricingCurrency] = useState<"USD" | "INR">("USD");

  // Force dark mode on landing page
  if (typeof document !== "undefined") {
    document.documentElement.classList.add("dark");
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 glow-blue">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <span className="font-bold text-gradient-electric">AI CTO Pro</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {identity ? (
              <Button
                size="sm"
                onClick={() => navigate({ to: "/dashboard" })}
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
                data-ocid="landing.primary_button"
              >
                Go to Dashboard <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate({ to: "/login" })}
                  data-ocid="landing.secondary_button"
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate({ to: "/login" })}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
                  data-ocid="landing.primary_button"
                >
                  Get Started Free
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl" />

        <div className="container relative z-10">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge
              variant="outline"
              className="mb-6 border-primary/40 bg-primary/10 text-primary px-4 py-1.5 text-xs font-medium"
            >
              <Sparkles className="mr-1.5 h-3 w-3" />
              AI-Powered Development Platform
            </Badge>

            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Your <span className="text-gradient-electric">AI-Powered</span>
              <br />
              CTO
            </h1>

            <p className="mb-10 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
              Build websites, apps, and full SaaS products in minutes. Powered
              by advanced AI that thinks and codes like a senior engineer.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => navigate({ to: "/login" })}
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 glow-blue px-8 h-12 text-base font-semibold"
                data-ocid="landing.primary_button"
              >
                Start Building Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate({ to: "/login" })}
                className="w-full sm:w-auto border-border/60 h-12 text-base px-8"
                data-ocid="landing.secondary_button"
              >
                <Code2 className="mr-2 h-4 w-4" />
                See Demo
              </Button>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              No credit card required · Free tier available · Built on ICP
            </p>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            className="mt-16 mx-auto max-w-4xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="glass rounded-2xl border border-border/40 overflow-hidden shadow-card-glow">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/40 bg-muted/30">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-muted-foreground font-mono">
                  AI CTO Pro — Terminal
                </span>
              </div>
              <div className="p-6 font-mono text-sm space-y-2">
                <div className="text-muted-foreground">
                  $ generate website --stack next.js --description "Modern SaaS
                  dashboard"
                </div>
                <div className="text-primary animate-fade-in">
                  ✓ Analyzing requirements...
                </div>
                <div
                  className="text-primary"
                  style={{ animationDelay: "0.3s" }}
                >
                  ✓ Generating project structure...
                </div>
                <div className="text-cyan-400">
                  ✓ Creating 23 files across 8 directories
                </div>
                <div className="text-green-400">
                  ✓ Website ready! Download or deploy instantly.
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-muted-foreground">$</span>
                  <span className="w-2 h-4 bg-primary animate-blink inline-block ml-0.5" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="container relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="mb-4 border-primary/40 bg-primary/10 text-primary"
            >
              Features
            </Badge>
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Everything you need to build{" "}
              <span className="text-gradient-electric">faster</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From idea to production in minutes. AI CTO Pro handles the heavy
              lifting so you can focus on what matters.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="gradient-border group"
              >
                <div
                  className={`rounded-lg border ${feature.border} bg-card p-6 h-full transition-all duration-300 hover:shadow-card-glow`}
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${feature.bg} mb-4`}
                  >
                    <feature.icon className={`h-5 w-5 ${feature.color}`} />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 relative">
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
        <div className="container relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge
              variant="outline"
              className="mb-4 border-primary/40 bg-primary/10 text-primary"
            >
              Pricing
            </Badge>
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Simple, transparent{" "}
              <span className="text-gradient-electric">pricing</span>
            </h2>
            <p className="text-muted-foreground">
              Start free. Upgrade when you're ready.
            </p>

            {/* Currency Toggle */}
            <div className="flex items-center justify-center mt-6">
              <div className="flex items-center rounded-full border border-border/60 bg-muted/40 p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setPricingCurrency("USD")}
                  data-ocid="landing.pricing_usd_toggle"
                  className={cn(
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                    pricingCurrency === "USD"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  USD ($)
                </button>
                <button
                  type="button"
                  onClick={() => setPricingCurrency("INR")}
                  data-ocid="landing.pricing_inr_toggle"
                  className={cn(
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                    pricingCurrency === "INR"
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  INR (₹)
                </button>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-8 max-w-3xl mx-auto sm:grid-cols-2">
            {pricingPlans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "rounded-xl border p-8 flex flex-col",
                  plan.highlight
                    ? "border-primary/40 bg-primary/5 glow-blue relative"
                    : "border-border bg-card",
                )}
              >
                {plan.highlight && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold">
                      {pricingCurrency === "INR" ? plan.priceINR : plan.price}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      /{plan.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <div className="shrink-0 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => navigate({ to: "/login" })}
                  variant={plan.highlight ? "default" : "outline"}
                  className={cn("w-full", plan.highlight && "glow-blue")}
                  data-ocid={
                    plan.highlight
                      ? "landing.primary_button"
                      : "landing.secondary_button"
                  }
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <motion.div
            className="rounded-2xl border border-primary/20 bg-primary/5 p-12 text-center glow-blue"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-3">
              Ready to build the future?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Join thousands of developers shipping faster with AI CTO Pro.
            </p>
            <Button
              size="lg"
              onClick={() => navigate({ to: "/login" })}
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-blue px-10 h-12 font-semibold"
              data-ocid="landing.primary_button"
            >
              Start Building for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-gradient-electric">
              AI CTO Pro
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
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
      </footer>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
