import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownToLine,
  Banknote,
  Bot,
  Building2,
  Check,
  Coins,
  CreditCard,
  Crown,
  DollarSign,
  FolderOpen,
  Key,
  LogOut,
  MessageSquare,
  MoreHorizontal,
  RefreshCw,
  Search,
  Server,
  Settings,
  Shield,
  Smartphone,
  TrendingUp,
  UserCheck,
  UserX,
  Users,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ADMIN_TOKEN_KEY, ADMIN_TOKEN_VALUE } from "./AdminLoginPage";

// ─── Types ─────────────────────────────────────────────────────────
interface MockUser {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro" | "enterprise";
  joined: string;
  status: "active" | "inactive";
  projects: number;
  chats: number;
}

interface ChatEntry {
  user: string;
  message: string;
  time: string;
}

interface Currency {
  code: string;
  symbol: string;
  name: string;
}

interface WithdrawalRecord {
  id: string;
  date: string;
  amount: string;
  currency: string;
  method: string;
}

// ─── Mock Data (empty — app not yet live) ──────────────────────────
const MOCK_USERS: MockUser[] = [];
const MOCK_CHATS: ChatEntry[] = [];

const PLAN_CONFIG = {
  enterprise: {
    label: "Enterprise",
    color: "text-purple-400",
    border: "border-purple-500/30",
    bg: "bg-purple-500/10",
  },
  pro: {
    label: "Pro",
    color: "text-yellow-400",
    border: "border-yellow-500/30",
    bg: "bg-yellow-500/10",
  },
  free: {
    label: "Free",
    color: "text-muted-foreground",
    border: "border-border",
    bg: "bg-muted/30",
  },
};

const CURRENCIES: Currency[] = [
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "BTC", symbol: "₿", name: "Bitcoin" },
  { code: "USDT", symbol: "₮", name: "USDT (Binance)" },
];

export default function AdminPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<MockUser[]>(MOCK_USERS);
  const [search, setSearch] = useState("");
  const [stripeKey, setStripeKey] = useState("");
  const [stripeSaved, setStripeSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("users");
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(
    CURRENCIES[0],
  );

  // ─── Withdrawal state ─────────────────────────────────────────
  const [withdrawMethod, setWithdrawMethod] = useState<
    "bank" | "upi" | "binance" | "other"
  >("bank");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  // Bank fields
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscSwift, setIfscSwift] = useState("");
  const [bankBranch, setBankBranch] = useState("");
  // UPI fields
  const [upiId, setUpiId] = useState("");
  // Binance fields
  const [binanceId, setBinanceId] = useState("");
  const [binanceToken, setBinanceToken] = useState("USDT");
  // Other fields
  const [otherMethodName, setOtherMethodName] = useState("");
  const [otherDetails, setOtherDetails] = useState("");
  // History
  const [withdrawalHistory, setWithdrawalHistory] = useState<
    WithdrawalRecord[]
  >([]);

  // ─── Auth Guard ────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem(ADMIN_TOKEN_KEY);
    if (token !== ADMIN_TOKEN_VALUE) {
      void navigate({ to: "/admin-login" });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    toast.success("Logged out of admin panel");
    void navigate({ to: "/" });
  };

  const handleRoleChange = (
    userId: string,
    newPlan: "free" | "pro" | "enterprise",
  ) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, plan: newPlan } : u)),
    );
    toast.success(`Plan updated to ${newPlan}`);
  };

  const handleStatusToggle = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "active" ? "inactive" : "active" }
          : u,
      ),
    );
    toast.success("User status updated");
  };

  const handleSaveStripe = () => {
    if (!stripeKey.trim()) return;
    setStripeSaved(true);
    toast.success("Stripe API key saved successfully");
    setTimeout(() => setStripeSaved(false), 3000);
  };

  const handleWithdraw = () => {
    const amount = Number.parseFloat(withdrawAmount);
    if (!withdrawAmount || Number.isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid withdrawal amount");
      return;
    }

    // Validate method-specific required fields
    if (withdrawMethod === "bank") {
      if (
        !bankName.trim() ||
        !accountHolder.trim() ||
        !accountNumber.trim() ||
        !ifscSwift.trim()
      ) {
        toast.error("Please fill in all required bank details");
        return;
      }
    } else if (withdrawMethod === "upi") {
      if (!upiId.trim()) {
        toast.error("Please enter your UPI ID");
        return;
      }
    } else if (withdrawMethod === "binance") {
      if (!binanceId.trim()) {
        toast.error("Please enter your Binance Pay ID or Email");
        return;
      }
    } else if (withdrawMethod === "other") {
      if (!otherMethodName.trim() || !otherDetails.trim()) {
        toast.error("Please fill in all payment method details");
        return;
      }
    }

    const methodLabel =
      withdrawMethod === "bank"
        ? "Bank Transfer"
        : withdrawMethod === "upi"
          ? "UPI"
          : withdrawMethod === "binance"
            ? `Binance Pay (${binanceToken})`
            : otherMethodName;

    const record: WithdrawalRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      amount: `${selectedCurrency.symbol}${amount.toLocaleString()}`,
      currency: selectedCurrency.code,
      method: methodLabel,
    };

    setWithdrawalHistory((prev) => [record, ...prev]);
    toast.success(
      `Withdrawal request submitted for ${selectedCurrency.symbol}${amount.toLocaleString()} ${selectedCurrency.code}`,
    );
    setWithdrawAmount("");
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.plan.includes(search.toLowerCase()),
  );

  const proSubscribers = users.filter((u) => u.plan !== "free");

  // ─── Dynamic STATS (Revenue uses selected currency) ────────────
  const STATS = useMemo(
    () => [
      {
        label: "Total Users",
        value: "0",
        icon: Users,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        trend: "Launch soon",
      },
      {
        label: "Active Subscriptions",
        value: "0",
        icon: CreditCard,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
        trend: "Launch soon",
      },
      {
        label: "Total Chats",
        value: "0",
        icon: MessageSquare,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        trend: "Launch soon",
      },
      {
        label: "Revenue",
        value: `${selectedCurrency.symbol}0/mo`,
        icon: DollarSign,
        color: "text-green-400",
        bg: "bg-green-500/10",
        trend: "Launch soon",
      },
      {
        label: "API Requests (24h)",
        value: "0",
        icon: Activity,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        trend: "Launch soon",
      },
      {
        label: "Server Uptime",
        value: "99.9%",
        icon: Server,
        color: "text-pink-400",
        bg: "bg-pink-500/10",
        trend: "Last 30 days",
      },
    ],
    [selectedCurrency],
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <Shield className="h-5 w-5 text-red-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Platform overview & user management
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Currency Selector */}
          <Select
            value={selectedCurrency.code}
            onValueChange={(code) => {
              const c = CURRENCIES.find((c) => c.code === code);
              if (c) setSelectedCurrency(c);
            }}
          >
            <SelectTrigger
              className="h-8 w-auto gap-1.5 text-xs bg-muted/40 border-border/50 pr-2"
              data-ocid="admin.currency.select"
            >
              <SelectValue>
                <span className="font-mono font-semibold">
                  {selectedCurrency.symbol}
                </span>{" "}
                {selectedCurrency.code}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => (
                <SelectItem key={c.code} value={c.code} className="text-xs">
                  <span className="font-mono mr-1">{c.symbol}</span>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
            <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-medium text-green-400">admin</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
            data-ocid="admin.delete_button"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="rounded-xl border border-border bg-card p-4 hover:shadow-card-glow transition-all duration-300"
            data-ocid="admin.stats.card"
          >
            <div
              className={`h-8 w-8 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}
            >
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <div className="text-xl font-bold mb-0.5">{stat.value}</div>
            <div className="text-xs text-muted-foreground leading-tight">
              {stat.label}
            </div>
            <div className="mt-1.5 text-xs text-muted-foreground/60 flex items-center gap-1">
              <TrendingUp className="h-2.5 w-2.5" />
              {stat.trend}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-muted/40 border border-border/50 mb-6 flex-wrap h-auto">
            <TabsTrigger
              value="users"
              className="gap-2 text-xs"
              data-ocid="admin.tab"
            >
              <Users className="h-3.5 w-3.5" />
              Users
            </TabsTrigger>
            <TabsTrigger
              value="subscriptions"
              className="gap-2 text-xs"
              data-ocid="admin.tab"
            >
              <Crown className="h-3.5 w-3.5" />
              Subscriptions
            </TabsTrigger>
            <TabsTrigger
              value="chats"
              className="gap-2 text-xs"
              data-ocid="admin.tab"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Recent Chats
            </TabsTrigger>
            <TabsTrigger
              value="withdraw"
              className="gap-2 text-xs"
              data-ocid="admin.tab"
            >
              <Banknote className="h-3.5 w-3.5" />
              Withdraw
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="gap-2 text-xs"
              data-ocid="admin.tab"
            >
              <Settings className="h-3.5 w-3.5" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* ── Users Tab ── */}
          <TabsContent value="users">
            <div className="rounded-xl border border-border overflow-hidden bg-card">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <h2 className="text-sm font-semibold">
                  Users ({filteredUsers.length})
                </h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search users..."
                      className="h-8 pl-8 pr-3 text-xs bg-background border-border/60 w-48"
                      data-ocid="admin.search_input"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => {
                      setSearch("");
                      toast.success("Refreshed!");
                    }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto" data-ocid="admin.table">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-border/50">
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Name
                      </TableHead>
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Email
                      </TableHead>
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Plan
                      </TableHead>
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Joined
                      </TableHead>
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Status
                      </TableHead>
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Projects
                      </TableHead>
                      <TableHead className="text-xs font-medium text-muted-foreground">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.length === 0 ? (
                      <TableRow data-ocid="admin.users.empty_state">
                        <TableCell colSpan={7}>
                          <div className="flex flex-col items-center justify-center py-12 gap-3 text-center">
                            <div className="h-12 w-12 rounded-xl bg-muted/40 flex items-center justify-center">
                              <Users className="h-6 w-6 text-muted-foreground/50" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">
                                No users yet
                              </p>
                              <p className="text-xs text-muted-foreground/60 mt-0.5">
                                Users will appear here after launch.
                              </p>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredUsers.map((user, idx) => {
                        const planCfg = PLAN_CONFIG[user.plan];
                        return (
                          <TableRow
                            key={user.id}
                            className="border-border/30 hover:bg-muted/20"
                            data-ocid={`admin.users.row.${idx + 1}`}
                          >
                            <TableCell>
                              <div className="flex items-center gap-2.5">
                                <Avatar className="h-7 w-7">
                                  <AvatarFallback className="bg-primary/20 text-primary text-xs">
                                    {user.name.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs font-medium">
                                  {user.name}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {user.email}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={`text-xs ${planCfg.color} ${planCfg.border} ${planCfg.bg}`}
                              >
                                {planCfg.label}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {user.joined}
                            </TableCell>
                            <TableCell>
                              <div
                                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                                  user.status === "active"
                                    ? "text-green-400"
                                    : "text-muted-foreground"
                                }`}
                              >
                                <div
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    user.status === "active"
                                      ? "bg-green-400"
                                      : "bg-muted-foreground"
                                  }`}
                                />
                                {user.status === "active"
                                  ? "Active"
                                  : "Inactive"}
                              </div>
                            </TableCell>
                            <TableCell className="text-xs">
                              {user.projects}
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 w-7 p-0 hover:bg-muted/60"
                                    data-ocid={`admin.users.edit_button.${idx + 1}`}
                                  >
                                    <MoreHorizontal className="h-3.5 w-3.5" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                  align="end"
                                  className="w-44"
                                >
                                  <DropdownMenuItem
                                    className="gap-2 text-xs"
                                    onClick={() =>
                                      handleRoleChange(user.id, "pro")
                                    }
                                  >
                                    <Crown className="h-3.5 w-3.5 text-yellow-400" />
                                    Upgrade to Pro
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="gap-2 text-xs"
                                    onClick={() =>
                                      handleRoleChange(user.id, "enterprise")
                                    }
                                  >
                                    <Crown className="h-3.5 w-3.5 text-purple-400" />
                                    Upgrade to Enterprise
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="gap-2 text-xs"
                                    onClick={() =>
                                      handleRoleChange(user.id, "free")
                                    }
                                  >
                                    <UserCheck className="h-3.5 w-3.5 text-blue-400" />
                                    Downgrade to Free
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    className="gap-2 text-xs text-destructive focus:text-destructive"
                                    onClick={() => handleStatusToggle(user.id)}
                                  >
                                    <UserX className="h-3.5 w-3.5" />
                                    {user.status === "active"
                                      ? "Deactivate"
                                      : "Activate"}
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* ── Subscriptions Tab ── */}
          <TabsContent value="subscriptions">
            <div className="rounded-xl border border-border overflow-hidden bg-card">
              <div className="px-5 py-4 border-b border-border">
                <h2 className="text-sm font-semibold">
                  Active Subscribers ({proSubscribers.length})
                </h2>
              </div>
              {proSubscribers.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-14 gap-3 text-center"
                  data-ocid="admin.subscriptions.empty_state"
                >
                  <div className="h-12 w-12 rounded-xl bg-muted/40 flex items-center justify-center">
                    <Crown className="h-6 w-6 text-muted-foreground/50" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      No active subscribers yet
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-0.5">
                      Paid subscribers will appear here after launch.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-border/30">
                  {proSubscribers.map((user, idx) => {
                    const planCfg = PLAN_CONFIG[user.plan];
                    return (
                      <div
                        key={user.id}
                        className="flex items-center gap-4 px-5 py-4 hover:bg-muted/20 transition-colors"
                        data-ocid={`admin.subscriptions.item.${idx + 1}`}
                      >
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/20 text-primary text-sm">
                            {user.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium">{user.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {user.email}
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs ${planCfg.color} ${planCfg.border} ${planCfg.bg}`}
                        >
                          {planCfg.label}
                        </Badge>
                        <div className="text-xs text-muted-foreground hidden sm:block">
                          Since {user.joined}
                        </div>
                        <div className="text-xs font-medium text-green-400">
                          {user.plan === "enterprise"
                            ? `${selectedCurrency.symbol}99/mo`
                            : `${selectedCurrency.symbol}29/mo`}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="px-5 py-4 border-t border-border bg-muted/20">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Total MRR</span>
                  <span className="font-bold text-green-400 text-base">
                    {selectedCurrency.symbol}0/mo
                  </span>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Chats Tab ── */}
          <TabsContent value="chats">
            <div className="rounded-xl border border-border overflow-hidden bg-card">
              <div className="px-5 py-4 border-b border-border">
                <h2 className="text-sm font-semibold">Recent Chat Sessions</h2>
              </div>
              {MOCK_CHATS.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-14 gap-3 text-center"
                  data-ocid="admin.chats.empty_state"
                >
                  <div className="h-12 w-12 rounded-xl bg-muted/40 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-muted-foreground/50" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      No chat sessions yet
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-0.5">
                      User conversations will appear here after launch.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-border/30">
                  {MOCK_CHATS.map((chat, idx) => (
                    <div
                      key={chat.user + chat.time}
                      className="flex items-start gap-4 px-5 py-4 hover:bg-muted/20 transition-colors"
                      data-ocid={`admin.chats.item.${idx + 1}`}
                    >
                      <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold">
                            {chat.user}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {chat.time}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {chat.message}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs border-green-500/30 text-green-400 bg-green-500/10 shrink-0"
                      >
                        Completed
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* ── Withdraw Tab ── */}
          <TabsContent value="withdraw">
            <div className="grid gap-6 max-w-2xl">
              {/* Withdraw Revenue Card */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-9 w-9 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <Banknote className="h-4 w-4 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Withdraw Revenue</h3>
                    <p className="text-xs text-muted-foreground">
                      Withdraw your earnings to your preferred payment method
                    </p>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                  {(
                    [
                      {
                        key: "bank",
                        label: "Bank Transfer",
                        icon: Building2,
                      },
                      { key: "upi", label: "UPI", icon: Smartphone },
                      {
                        key: "binance",
                        label: "Binance Pay",
                        icon: Coins,
                      },
                      { key: "other", label: "Other", icon: Wallet },
                    ] as const
                  ).map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setWithdrawMethod(key)}
                      data-ocid={`admin.withdraw.${key}.toggle`}
                      className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-xs font-medium transition-all ${
                        withdrawMethod === key
                          ? "border-primary/50 bg-primary/10 text-primary"
                          : "border-border/50 bg-muted/20 text-muted-foreground hover:border-border hover:bg-muted/40"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </button>
                  ))}
                </div>

                {/* Method-specific fields */}
                <div className="space-y-3 mb-5">
                  {withdrawMethod === "bank" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Bank Name *</Label>
                        <Input
                          placeholder="e.g. State Bank of India"
                          value={bankName}
                          onChange={(e) => setBankName(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.bank.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Account Holder Name *</Label>
                        <Input
                          placeholder="Full name on account"
                          value={accountHolder}
                          onChange={(e) => setAccountHolder(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.bank.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Account Number *</Label>
                        <Input
                          placeholder="Account number"
                          value={accountNumber}
                          onChange={(e) => setAccountNumber(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.bank.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">IFSC / SWIFT Code *</Label>
                        <Input
                          placeholder="e.g. SBIN0001234"
                          value={ifscSwift}
                          onChange={(e) => setIfscSwift(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.bank.input"
                        />
                      </div>
                      <div className="space-y-1.5 sm:col-span-2">
                        <Label className="text-xs">
                          Bank Branch{" "}
                          <span className="text-muted-foreground">
                            (optional)
                          </span>
                        </Label>
                        <Input
                          placeholder="Branch name or address"
                          value={bankBranch}
                          onChange={(e) => setBankBranch(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.bank.input"
                        />
                      </div>
                    </div>
                  )}

                  {withdrawMethod === "upi" && (
                    <div className="space-y-1.5">
                      <Label className="text-xs">UPI ID *</Label>
                      <Input
                        placeholder="yourname@upi or yourname@paytm"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="h-9 text-xs bg-background border-border/60"
                        data-ocid="admin.withdraw.upi.input"
                      />
                    </div>
                  )}

                  {withdrawMethod === "binance" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">
                          Binance Pay ID or Email *
                        </Label>
                        <Input
                          placeholder="Binance ID or email"
                          value={binanceId}
                          onChange={(e) => setBinanceId(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.binance.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Currency / Token</Label>
                        <Select
                          value={binanceToken}
                          onValueChange={setBinanceToken}
                        >
                          <SelectTrigger
                            className="h-9 text-xs bg-background border-border/60"
                            data-ocid="admin.withdraw.binance.select"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {["USDT", "BTC", "ETH", "BNB"].map((t) => (
                              <SelectItem key={t} value={t} className="text-xs">
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {withdrawMethod === "other" && (
                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Payment Method Name *</Label>
                        <Input
                          placeholder="e.g. PayPal, Wise, Crypto Wallet"
                          value={otherMethodName}
                          onChange={(e) => setOtherMethodName(e.target.value)}
                          className="h-9 text-xs bg-background border-border/60"
                          data-ocid="admin.withdraw.other.input"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">
                          Payment Details / Address *
                        </Label>
                        <Textarea
                          placeholder="Account details, wallet address, or instructions"
                          value={otherDetails}
                          onChange={(e) => setOtherDetails(e.target.value)}
                          className="text-xs bg-background border-border/60 resize-none"
                          rows={3}
                          data-ocid="admin.withdraw.other.textarea"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Amount + Submit */}
                <div className="flex gap-3 items-end">
                  <div className="flex-1 space-y-1.5">
                    <Label className="text-xs">Amount *</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-muted-foreground">
                        {selectedCurrency.symbol}
                      </span>
                      <Input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                        className="h-9 pl-7 text-xs bg-background border-border/60"
                        data-ocid="admin.withdraw.amount.input"
                      />
                    </div>
                  </div>
                  <Button
                    onClick={handleWithdraw}
                    className="gap-2 bg-green-600 hover:bg-green-500 text-white border-0 h-9"
                    data-ocid="admin.withdraw.submit_button"
                  >
                    <ArrowDownToLine className="h-3.5 w-3.5" />
                    Withdraw
                  </Button>
                </div>
              </div>

              {/* Withdrawal History */}
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="px-5 py-4 border-b border-border">
                  <h3 className="text-sm font-semibold">Withdrawal History</h3>
                </div>
                {withdrawalHistory.length === 0 ? (
                  <div
                    className="flex flex-col items-center justify-center py-10 gap-3 text-center"
                    data-ocid="admin.withdraw.history.empty_state"
                  >
                    <div className="h-10 w-10 rounded-xl bg-muted/40 flex items-center justify-center">
                      <Banknote className="h-5 w-5 text-muted-foreground/40" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      No withdrawals yet
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-border/30">
                    {withdrawalHistory.map((record, idx) => (
                      <div
                        key={record.id}
                        className="flex items-center gap-4 px-5 py-3.5"
                        data-ocid={`admin.withdraw.history.item.${idx + 1}`}
                      >
                        <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                          <ArrowDownToLine className="h-4 w-4 text-green-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold">
                            {record.amount}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {record.method} · {record.date}
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className="text-xs border-yellow-500/30 text-yellow-400 bg-yellow-500/10 shrink-0"
                        >
                          Pending
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* ── Settings Tab ── */}
          <TabsContent value="settings">
            <div className="grid gap-6 max-w-2xl">
              {/* Stripe API Key */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Key className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Stripe API Key</h3>
                    <p className="text-xs text-muted-foreground">
                      Configure Stripe for payment processing
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <Input
                    type="password"
                    placeholder="sk_live_..."
                    value={stripeKey}
                    onChange={(e) => setStripeKey(e.target.value)}
                    className="bg-background border-border/60 font-mono text-sm"
                    data-ocid="admin.settings.input"
                  />
                  <Button
                    onClick={handleSaveStripe}
                    disabled={!stripeKey.trim()}
                    className="gap-2"
                    data-ocid="admin.settings.save_button"
                  >
                    {stripeSaved ? (
                      <>
                        <Check className="h-4 w-4 text-green-400" />
                        Saved!
                      </>
                    ) : (
                      "Save API Key"
                    )}
                  </Button>
                </div>
              </div>

              {/* Platform Stats */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-9 w-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <FolderOpen className="h-4 w-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Platform Overview</h3>
                    <p className="text-xs text-muted-foreground">
                      Current platform statistics
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Total Users", value: "0" },
                    { label: "Pro Subscribers", value: "0" },
                    { label: "Free Users", value: "0" },
                    {
                      label: "Monthly Revenue",
                      value: `${selectedCurrency.symbol}0`,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg bg-muted/40 p-3 border border-border/50"
                    >
                      <div className="text-xl font-bold mb-0.5">
                        {item.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin Info */}
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="h-5 w-5 text-red-400" />
                  <h3 className="text-sm font-semibold text-red-400">
                    Admin Session
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  You are logged in as{" "}
                  <strong className="text-foreground">admin</strong>. Your
                  session is stored locally and persists until you log out.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  data-ocid="admin.settings.delete_button"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout from Admin
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>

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
