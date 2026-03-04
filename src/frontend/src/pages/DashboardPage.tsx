import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Clock,
  Code2,
  Copy,
  CreditCard,
  FolderOpen,
  Globe,
  MessageSquare,
  Smartphone,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { getScopedStorage } from "../hooks/useUserStorage";

const quickActions = [
  {
    to: "/chat",
    icon: MessageSquare,
    title: "AI Chat",
    description: "Talk to your AI engineer",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    badge: "Chat",
  },
  {
    to: "/website-builder",
    icon: Globe,
    title: "Website Builder",
    description: "Generate a complete website",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    badge: "Builder",
  },
  {
    to: "/website-cloner",
    icon: Copy,
    title: "Website Cloner",
    description: "Clone and improve any site",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    badge: "Clone",
  },
  {
    to: "/app-builder",
    icon: Smartphone,
    title: "App Builder",
    description: "Generate web or mobile apps",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    badge: "Build",
  },
  {
    to: "/saas-generator",
    icon: Zap,
    title: "SaaS Generator",
    description: "Full SaaS from an idea",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    badge: "Generate",
  },
  {
    to: "/projects",
    icon: FolderOpen,
    title: "My Projects",
    description: "View saved projects",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    badge: "Projects",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const ONBOARDING_KEY = "ai-cto-onboarding-dismissed";

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const principalStr = identity?.getPrincipal().toString() ?? "";
  const shortPrincipal = principalStr
    ? `${principalStr.slice(0, 10)}...`
    : "Developer";

  const storage = getScopedStorage(principalStr || "anonymous");

  const [onboardingDismissed, setOnboardingDismissed] = useState(() => {
    return storage.load<boolean>(ONBOARDING_KEY, false);
  });

  const projectCount = 0;
  const showOnboarding = !onboardingDismissed && projectCount === 0;

  const dismissOnboarding = () => {
    storage.save(ONBOARDING_KEY, true);
    setOnboardingDismissed(true);
  };

  // Sync dismissed state if localStorage changes externally
  useEffect(() => {
    const handleStorage = () => {
      const val = storage.load<boolean>(ONBOARDING_KEY, false);
      if (val) setOnboardingDismissed(true);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [storage]);

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold mb-1">
            Welcome back,{" "}
            <span className="text-gradient-electric font-mono text-lg">
              {shortPrincipal}
            </span>
          </h1>
          <p className="text-sm text-muted-foreground">
            Your AI development workspace is ready.
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/chat" })}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
        >
          <Sparkles className="h-4 w-4" />
          Start Chat
        </Button>
      </motion.div>

      {/* Onboarding Banner */}
      {showOnboarding && (
        <motion.div
          data-ocid="dashboard.onboarding_banner"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="relative rounded-xl border border-primary/30 bg-gradient-to-r from-primary/10 via-blue-500/10 to-cyan-500/10 p-5 overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1">
                Your AI assistant is ready!
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Build any website, app, or SaaS product — just describe what you
                want.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                size="sm"
                onClick={() => void navigate({ to: "/chat" })}
                className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
                data-ocid="dashboard.onboarding_start_button"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Start with AI Chat
              </Button>
              <button
                type="button"
                onClick={dismissOnboarding}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                aria-label="Dismiss onboarding banner"
                data-ocid="dashboard.onboarding_dismiss_button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats Row */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {[
          {
            label: "Projects Created",
            value: "0",
            icon: FolderOpen,
            color: "text-blue-400",
            trend: "No activity yet",
          },
          {
            label: "AI Chat Sessions",
            value: "0",
            icon: MessageSquare,
            color: "text-cyan-400",
            trend: "No activity yet",
          },
          {
            label: "Code Files Generated",
            value: "0",
            icon: Code2,
            color: "text-purple-400",
            trend: "No activity yet",
          },
          {
            label: "AI Tokens Used",
            value: "0",
            icon: Activity,
            color: "text-green-400",
            trend: "No activity yet",
          },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="rounded-xl border border-border bg-card p-5 hover:shadow-card-glow transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center">
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <TrendingUp className="h-3.5 w-3.5 text-green-400" />
            </div>
            <div className="text-2xl font-bold mb-0.5">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
            <div className="mt-2 text-xs text-muted-foreground/70">
              {stat.trend}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold">Quick Actions</h2>
          <Badge
            variant="outline"
            className="text-xs border-primary/30 text-primary"
          >
            6 tools
          </Badge>
        </div>
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {quickActions.map((action) => (
            <motion.button
              key={action.to}
              variants={itemVariants}
              onClick={() => void navigate({ to: action.to as "/" })}
              className={`text-left rounded-xl border ${action.border} bg-card p-5 hover:shadow-card-glow transition-all duration-300 group hover:bg-card/80 cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`h-9 w-9 rounded-lg ${action.bg} flex items-center justify-center`}
                >
                  <action.icon
                    className={`h-4.5 w-4.5 ${action.color}`}
                    style={{ height: "18px", width: "18px" }}
                  />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all duration-200" />
              </div>
              <div className="font-semibold text-sm mb-1">{action.title}</div>
              <div className="text-xs text-muted-foreground">
                {action.description}
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Recent Activity + Billing */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <motion.div
          className="lg:col-span-2 rounded-xl border border-border bg-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-sm font-semibold mb-4">Recent Activity</h2>
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="h-12 w-12 rounded-xl bg-muted/60 flex items-center justify-center mb-3">
              <Clock className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              No activity yet
            </p>
            <p className="text-xs text-muted-foreground/70 max-w-xs">
              Your build history will appear here once you start.
            </p>
          </div>
        </motion.div>

        {/* Plan Status */}
        <motion.div
          className="rounded-xl border border-border bg-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-sm font-semibold mb-4">Plan Status</h2>
          <div className="rounded-lg border border-border/50 p-4 mb-4 bg-muted/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Free Plan</span>
              <Badge variant="outline" className="text-xs">
                Current
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground mb-3">$0/month</div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Chat messages</span>
                  <span>0/10</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-0 rounded-full bg-primary" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Generations</span>
                  <span>0/3</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-0 rounded-full bg-cyan-400" />
                </div>
              </div>
            </div>
          </div>
          <Button
            onClick={() => navigate({ to: "/billing" })}
            className="w-full gap-2 bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30"
            variant="outline"
            data-ocid="billing.upgrade_button"
          >
            <CreditCard className="h-4 w-4" />
            Upgrade to Pro
          </Button>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4">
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
      </footer>
    </div>
  );
}
