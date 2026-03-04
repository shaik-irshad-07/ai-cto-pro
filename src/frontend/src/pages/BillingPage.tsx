import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  CreditCard,
  Loader2,
  Receipt,
  Shield,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCreateCheckoutSession } from "../hooks/useQueries";

const FREE_FEATURES = [
  "10 AI chat messages/day",
  "3 website generations/month",
  "1 app build/month",
  "Basic code export",
  "Community support",
];

const PRO_FEATURES = [
  "Unlimited AI chat messages",
  "Unlimited website generations",
  "Unlimited app builds",
  "SaaS generator access",
  "Full code download + deploy",
  "Priority email support",
  "Admin dashboard",
  "API access",
  "14-day free trial",
];

const BILLING_HISTORY = [
  { date: "Feb 1, 2026", amount: "$0.00", plan: "Free Plan", status: "Active" },
];

export default function BillingPage() {
  const { identity, clear } = useInternetIdentity();
  const navigate = useNavigate();
  const { mutateAsync: createCheckout, isPending } = useCreateCheckoutSession();
  const [currentPlan] = useState<"free" | "pro">("free");
  const [billingCurrency, setBillingCurrency] = useState<"USD" | "INR">("USD");
  const [cancelRulesOpen, setCancelRulesOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelConfirmText, setCancelConfirmText] = useState("");

  const handleCancelAccount = async () => {
    clear();
    toast.error(
      "Account cancellation requested. All your data will be deleted within 30 days.",
    );
    void navigate({ to: "/" });
  };

  const handleUpgrade = async () => {
    if (!identity) {
      toast.error("Please sign in first");
      return;
    }

    try {
      const origin = window.location.origin;
      const url = await createCheckout({
        items: [
          {
            productName: "AI CTO Pro — Pro Plan",
            productDescription:
              "Unlimited AI development tools, code generation, and more.",
            currency: "usd",
            quantity: BigInt(1),
            priceInCents: BigInt(2900),
          },
        ],
        successUrl: `${origin}/billing?success=true`,
        cancelUrl: `${origin}/billing`,
      });

      if (url) {
        window.location.href = url;
      } else {
        toast.info("Checkout session created! Redirecting...");
      }
    } catch {
      toast.error(
        "Stripe is not configured yet. Contact admin to set up payments.",
      );
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <CreditCard className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Billing & Plans</h1>
          <p className="text-sm text-muted-foreground">
            Manage your subscription
          </p>
        </div>
      </div>

      {/* Current Plan Banner */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
              <Shield
                className="h-4.5 w-4.5 text-muted-foreground"
                style={{ height: "18px", width: "18px" }}
              />
            </div>
            <div>
              <div className="text-sm font-semibold">
                Current Plan: <span className="text-primary">Free</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Renews never · $0/month
              </div>
            </div>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary">
            Active
          </Badge>
        </div>
      </div>

      {/* Currency Toggle */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Currency:</span>
        <div className="flex items-center rounded-full border border-border/60 bg-muted/40 p-1 gap-1">
          <button
            type="button"
            onClick={() => setBillingCurrency("USD")}
            data-ocid="billing.currency_usd_toggle"
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
              billingCurrency === "USD"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            USD ($)
          </button>
          <button
            type="button"
            onClick={() => setBillingCurrency("INR")}
            data-ocid="billing.currency_inr_toggle"
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
              billingCurrency === "INR"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            INR (₹)
          </button>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Free Plan */}
        <motion.div
          data-ocid="billing.free_card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-card p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold">Free</h3>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold">$0</span>
                <span className="text-muted-foreground text-sm">/forever</span>
              </div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center">
              <Shield className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          <ul className="space-y-2.5 mb-6 flex-1">
            {FREE_FEATURES.map((f) => (
              <li
                key={f}
                className="flex items-center gap-2.5 text-sm text-muted-foreground"
              >
                <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <Check className="h-2.5 w-2.5 text-muted-foreground" />
                </div>
                {f}
              </li>
            ))}
          </ul>

          <Button
            variant="outline"
            className="w-full border-border/60"
            disabled={currentPlan === "free"}
          >
            {currentPlan === "free" ? "Current Plan" : "Downgrade"}
          </Button>
        </motion.div>

        {/* Pro Plan */}
        <motion.div
          data-ocid="billing.pro_card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative rounded-xl border border-primary/40 bg-primary/5 p-6 flex flex-col glow-blue"
        >
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs">
            <Star className="h-3 w-3 mr-1" />
            Most Popular
          </Badge>

          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-gradient-electric">Pro</h3>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold">
                  {billingCurrency === "INR" ? "₹2,499" : "$29"}
                </span>
                <span className="text-muted-foreground text-sm">/month</span>
              </div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary" />
            </div>
          </div>

          <ul className="space-y-2.5 mb-6 flex-1">
            {PRO_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm">
                <div className="h-4 w-4 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Check className="h-2.5 w-2.5 text-primary" />
                </div>
                {f}
              </li>
            ))}
          </ul>

          <Button
            onClick={handleUpgrade}
            disabled={isPending || currentPlan === "pro"}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-blue font-semibold gap-2"
            data-ocid="billing.upgrade_button"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : currentPlan === "pro" ? (
              "Current Plan"
            ) : (
              <>
                Upgrade to Pro
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            14-day free trial · Cancel anytime
          </p>
        </motion.div>
      </div>

      {/* Billing History */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Receipt className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold">Billing History</h2>
        </div>
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-4 gap-4 px-4 py-3 bg-muted/40 border-b border-border text-xs font-medium text-muted-foreground">
            <span>Date</span>
            <span>Plan</span>
            <span>Amount</span>
            <span>Status</span>
          </div>
          {BILLING_HISTORY.map((item) => (
            <div
              key={item.date}
              className="grid grid-cols-4 gap-4 px-4 py-3.5 text-sm border-b border-border/50 last:border-0"
            >
              <span className="text-muted-foreground">{item.date}</span>
              <span>{item.plan}</span>
              <span className="font-mono">{item.amount}</span>
              <Badge
                variant="outline"
                className="w-fit text-xs border-green-500/30 text-green-400"
              >
                {item.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* FAQ */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold">Frequently Asked Questions</h2>
        {[
          {
            q: "Can I cancel my subscription at any time?",
            a: "Yes! You can cancel anytime from this page. Your access continues until the end of the current billing period.",
          },
          {
            q: "What happens to my projects if I downgrade?",
            a: "Your existing projects are preserved. You'll just be limited to the free tier generation limits going forward.",
          },
          {
            q: "Do you offer refunds?",
            a: "Yes — we offer a full refund within 7 days of your first Pro charge. Contact support@aictopro.com.",
          },
        ].map((faq) => (
          <div
            key={faq.q}
            className="rounded-lg border border-border/50 bg-card p-4"
          >
            <h3 className="text-sm font-medium mb-1.5">{faq.q}</h3>
            <p className="text-xs text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>

      <Separator />

      {/* Cancel Account Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-destructive" />
          <h2 className="text-sm font-semibold text-destructive">
            Cancel Account
          </h2>
        </div>

        {/* Collapsible Rules */}
        <div className="rounded-xl border border-destructive/20 bg-destructive/5 overflow-hidden">
          <button
            type="button"
            onClick={() => setCancelRulesOpen(!cancelRulesOpen)}
            className="flex w-full items-center justify-between px-5 py-4 text-sm font-medium hover:bg-destructive/10 transition-colors"
          >
            <span>Account Cancellation Policy — Read Before Proceeding</span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${cancelRulesOpen ? "rotate-180" : ""}`}
            />
          </button>

          {cancelRulesOpen && (
            <div className="px-5 pb-5 space-y-3 border-t border-destructive/20">
              <ul className="space-y-2.5 mt-4">
                {[
                  {
                    num: 1,
                    text: "All projects and data will be permanently deleted from our servers.",
                  },
                  {
                    num: 2,
                    text: "Active subscriptions will NOT be refunded — your billing period continues until the end of the current cycle.",
                  },
                  {
                    num: 3,
                    text: "You have 30 days to re-activate your account before permanent deletion occurs.",
                  },
                  {
                    num: 4,
                    text: "Free plan accounts are deleted immediately upon cancellation with no grace period.",
                  },
                  {
                    num: 5,
                    text: "This action cannot be undone after the 30-day grace period expires.",
                  },
                  {
                    num: 6,
                    text: "Any generated code, chat history, and saved files will be unrecoverable.",
                  },
                ].map((rule) => (
                  <li
                    key={rule.num}
                    className="flex items-start gap-2.5 text-sm"
                  >
                    <div className="h-5 w-5 rounded-full bg-destructive/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs text-destructive font-bold">
                        {rule.num}
                      </span>
                    </div>
                    <span className="text-muted-foreground">{rule.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between p-5 rounded-xl border border-destructive/20 bg-card">
          <div>
            <p className="text-sm font-medium">Cancel your account</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              This will begin the 30-day deletion countdown for paid accounts.
            </p>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setCancelDialogOpen(true)}
            data-ocid="billing.cancel_account_button"
            className="gap-2 shrink-0"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Cancel My Account
          </Button>
        </div>
      </div>

      {/* Cancel Account Dialog */}
      <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <AlertDialogContent data-ocid="billing.cancel_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Cancel Your Account?
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-3">
              <p>
                This is a permanent action. All your projects, chat history, and
                data will be scheduled for deletion.
              </p>
              <ul className="text-xs space-y-1 list-disc pl-4">
                <li>Paid accounts have a 30-day grace period to reactivate.</li>
                <li>Free accounts are deleted immediately.</li>
                <li>
                  No refunds for the current billing period will be issued.
                </li>
              </ul>
              <p className="font-medium text-foreground pt-2">
                Type{" "}
                <code className="bg-muted px-1.5 py-0.5 rounded text-destructive font-mono text-xs">
                  DELETE MY ACCOUNT
                </code>{" "}
                to confirm:
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input
            value={cancelConfirmText}
            onChange={(e) => setCancelConfirmText(e.target.value)}
            placeholder="Type DELETE MY ACCOUNT"
            className="border-destructive/40 focus-visible:ring-destructive/40"
            data-ocid="billing.cancel_confirm_input"
          />
          <AlertDialogFooter>
            <button
              type="button"
              onClick={() => {
                setCancelDialogOpen(false);
                setCancelConfirmText("");
              }}
              className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-accent transition-colors"
              data-ocid="billing.cancel_dialog"
            >
              Keep My Account
            </button>
            <Button
              variant="destructive"
              disabled={cancelConfirmText !== "DELETE MY ACCOUNT"}
              onClick={() => {
                setCancelDialogOpen(false);
                setCancelConfirmText("");
                void handleCancelAccount();
              }}
              data-ocid="billing.cancel_confirm_button"
            >
              Permanently Cancel Account
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <footer className="text-center py-2">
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
