import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import {
  Bot,
  ChevronDown,
  Copy,
  CreditCard,
  ExternalLink,
  FolderOpen,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Send,
  Shield,
  Smartphone,
  Sparkles,
  Sun,
  User,
  X,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { ADMIN_TOKEN_KEY, ADMIN_TOKEN_VALUE } from "../pages/AdminLoginPage";

const toolsLinks = [
  { to: "/website-builder" as const, label: "Website Builder", icon: Globe },
  { to: "/website-cloner" as const, label: "Website Cloner", icon: Copy },
  { to: "/app-builder" as const, label: "App Builder", icon: Smartphone },
  { to: "/saas-generator" as const, label: "SaaS Generator", icon: Zap },
];

type NavRoute =
  | "/dashboard"
  | "/chat"
  | "/projects"
  | "/billing"
  | "/admin"
  | "/admin-login"
  | "/website-builder"
  | "/website-cloner"
  | "/app-builder"
  | "/saas-generator";

function NavItem({
  to,
  icon: Icon,
  label,
  ocid,
  onClick,
}: {
  to: NavRoute;
  icon: React.ElementType;
  label: string;
  ocid: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      data-ocid={ocid}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
        "hover:bg-primary/10 hover:text-primary",
      )}
      activeProps={{
        className: "bg-primary/15 text-primary border border-primary/20",
      }}
      inactiveProps={{ className: "text-muted-foreground" }}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </Link>
  );
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "init",
    role: "assistant",
    text: "Hi! I'm your AI CTO. Ask me anything about building websites, apps, or SaaS products. For full AI capabilities, visit the AI Chat page.",
  },
];

export default function Layout() {
  const { identity, clear } = useInternetIdentity();

  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [aiSheetOpen, setAiSheetOpen] = useState(false);
  const [chatMessages, setChatMessages] =
    useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState("");
  const [chatSending, setChatSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isAdminAuthenticated =
    typeof localStorage !== "undefined" &&
    localStorage.getItem(ADMIN_TOKEN_KEY) === ADMIN_TOKEN_VALUE;
  const adminRoute: NavRoute = isAdminAuthenticated ? "/admin" : "/admin-login";

  const principalStr = identity?.getPrincipal().toString() ?? "";
  const shortPrincipal = principalStr
    ? `${principalStr.slice(0, 5)}...${principalStr.slice(-3)}`
    : "User";

  const handleLogout = () => {
    clear();
    void navigate({ to: "/" });
  };

  const handleSendChat = () => {
    const text = chatInput.trim();
    if (!text || chatSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatSending(true);

    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        role: "assistant",
        text: "Great question! For detailed code and full AI responses, head to the AI Chat page. I'm here for quick answers and guidance.",
      };
      setChatMessages((prev) => [...prev, assistantMsg]);
      setChatSending(false);
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark", !isDark);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <Link
        to="/dashboard"
        className="flex items-center gap-2.5 px-4 py-5 border-b border-border"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 glow-blue">
          <Bot className="h-4 w-4 text-primary" />
        </div>
        <span className="font-semibold text-sm text-gradient-electric">
          AI CTO Pro
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto scrollbar-thin">
        <NavItem
          to="/dashboard"
          icon={LayoutDashboard}
          label="Dashboard"
          ocid="nav.dashboard_link"
          onClick={() => setSidebarOpen(false)}
        />
        <NavItem
          to="/chat"
          icon={MessageSquare}
          label="AI Chat"
          ocid="nav.chat_link"
          onClick={() => setSidebarOpen(false)}
        />

        {/* Tools Section */}
        <div>
          <button
            type="button"
            onClick={() => setToolsOpen(!toolsOpen)}
            className="flex w-full items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200"
          >
            <span className="flex items-center gap-3">
              <Zap className="h-4 w-4" />
              Tools
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                toolsOpen && "rotate-180",
              )}
            />
          </button>
          {toolsOpen && (
            <div className="ml-3 mt-1 space-y-0.5 border-l border-border pl-3">
              {toolsLinks.map((t) => (
                <Link
                  key={t.to}
                  to={t.to}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2.5 px-2 py-2 rounded-md text-xs font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200"
                  activeProps={{ className: "text-primary" }}
                >
                  <t.icon className="h-3.5 w-3.5" />
                  {t.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <NavItem
          to="/projects"
          icon={FolderOpen}
          label="Projects"
          ocid="nav.projects_link"
          onClick={() => setSidebarOpen(false)}
        />
        <NavItem
          to="/billing"
          icon={CreditCard}
          label="Billing"
          ocid="nav.billing_link"
          onClick={() => setSidebarOpen(false)}
        />

        <NavItem
          to={adminRoute}
          icon={Shield}
          label="Admin Panel"
          ocid="nav.admin_link"
          onClick={() => setSidebarOpen(false)}
        />
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-border">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 flex-col bg-sidebar border-r border-border shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
            role="button"
            tabIndex={-1}
            aria-label="Close sidebar"
          />
          <aside className="absolute left-0 top-0 h-full w-64 bg-sidebar border-r border-border animate-slide-in-right">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-3 p-2 rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-14 items-center justify-between px-4 border-b border-border bg-background/80 backdrop-blur-sm shrink-0">
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden lg:block" />

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 h-9">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {shortPrincipal.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline text-xs font-mono text-muted-foreground">
                    {shortPrincipal}
                  </span>
                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  className="gap-2"
                  onClick={() => void navigate({ to: "/billing" })}
                >
                  <User className="h-4 w-4" />
                  Account
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="gap-2 text-destructive focus:text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <Outlet />
        </main>
      </div>

      {/* Floating AI Assistant Button */}
      <button
        type="button"
        onClick={() => setAiSheetOpen(true)}
        data-ocid="layout.ai_assistant_button"
        style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 50 }}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-200 glow-blue font-medium text-sm"
      >
        <Sparkles className="h-4 w-4" />
        <span className="hidden sm:inline">AI Assistant</span>
      </button>

      {/* AI Assistant Sheet */}
      <Sheet open={aiSheetOpen} onOpenChange={setAiSheetOpen}>
        <SheetContent
          side="right"
          className="w-full sm:w-[400px] p-0 flex flex-col"
          data-ocid="layout.ai_assistant_sheet"
        >
          <SheetHeader className="px-4 py-4 border-b border-border shrink-0">
            <div className="flex items-center justify-between">
              <SheetTitle className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                AI Assistant
              </SheetTitle>
              <button
                type="button"
                onClick={() => void navigate({ to: "/chat" })}
                className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors font-medium"
              >
                <ExternalLink className="h-3 w-3" />
                Full Chat
              </button>
            </div>
          </SheetHeader>

          {/* Messages */}
          <ScrollArea className="flex-1 px-4 py-4">
            <div className="space-y-3">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground border border-border/50",
                    )}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatSending && (
                <div className="flex justify-start">
                  <div className="bg-muted border border-border/50 rounded-xl px-3.5 py-2.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" />
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="px-4 py-4 border-t border-border shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendChat();
                  }
                }}
                placeholder="Ask anything..."
                className="flex-1 h-9 rounded-lg border border-border bg-muted/40 px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors"
                data-ocid="layout.ai_assistant_input"
              />
              <button
                type="button"
                onClick={handleSendChat}
                disabled={!chatInput.trim() || chatSending}
                data-ocid="layout.ai_assistant_send_button"
                className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
