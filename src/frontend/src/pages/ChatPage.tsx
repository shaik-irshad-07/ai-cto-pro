import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  Bot,
  Check,
  Code,
  Copy,
  MessageSquare,
  Plus,
  Send,
  Trash2,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { getScopedStorage } from "../hooks/useUserStorage";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

const AI_RESPONSES: Record<string, string> = {
  default: `I'm your AI CTO! I can help you with:

\`\`\`
• Architecture design & technical decisions
• Code review & best practices
• Full-stack development (React, Next.js, Node.js)
• Database schema design (PostgreSQL, MongoDB)
• API design (REST, GraphQL)
• DevOps & deployment strategies
• Performance optimization
• Security best practices
\`\`\`

What would you like to build today?`,

  react: `Here's a production-ready React component pattern:

\`\`\`typescript
// Custom hook for data fetching with React Query
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface User {
  id: string;
  name: string;
  email: string;
}

export function useUsers() {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await fetch('/api/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      return res.json();
    },
    staleTime: 60_000,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<User, 'id'>) => {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
\`\`\`

**Key patterns I recommend:**
- React Query for server state management
- Zod for runtime validation
- TypeScript strict mode enabled
- Component composition over props drilling`,

  nextjs: `Here's a Next.js 14 App Router project structure:

\`\`\`
my-nextjs-app/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx        # Dashboard shell
│   │   ├── page.tsx          # Dashboard home
│   │   └── settings/page.tsx
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   └── users/route.ts
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── ui/                   # shadcn/ui components
│   └── features/             # Feature components
├── lib/
│   ├── auth.ts               # NextAuth config
│   ├── db.ts                 # Prisma client
│   └── utils.ts
├── prisma/
│   └── schema.prisma
└── middleware.ts             # Auth middleware
\`\`\`

This architecture supports **Server Components** for data fetching, **Client Components** for interactivity, and **Server Actions** for mutations.`,

  api: `Here's a production REST API with FastAPI:

\`\`\`python
from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List
import uvicorn

app = FastAPI(title="AI CTO Pro API", version="1.0.0")

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Users router
@app.get("/users", response_model=List[UserSchema])
async def list_users(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(User).offset(skip).limit(limit).all()

@app.post("/users", response_model=UserSchema, status_code=201)
async def create_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = User(**user.dict())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
\`\`\`

**Architecture recommendations:**
- Use \`Depends()\` for dependency injection
- Pydantic models for validation
- Alembic for database migrations
- Redis for caching hot data`,
};

function getAIResponse(message: string): string {
  const lower = message.toLowerCase();
  if (
    lower.includes("react") ||
    lower.includes("component") ||
    lower.includes("hook")
  ) {
    return AI_RESPONSES.react;
  }
  if (
    lower.includes("next") ||
    lower.includes("nextjs") ||
    lower.includes("app router")
  ) {
    return AI_RESPONSES.nextjs;
  }
  if (
    lower.includes("api") ||
    lower.includes("backend") ||
    lower.includes("fastapi")
  ) {
    return AI_RESPONSES.api;
  }
  return AI_RESPONSES.default;
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-3 rounded-lg overflow-hidden border border-border/60">
      <div className="flex items-center justify-between px-4 py-2 bg-muted/60 border-b border-border/40">
        <div className="flex items-center gap-2">
          <Code className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-mono">
            {language || "code"}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto scrollbar-thin">
        <code className="code-block text-xs text-foreground/90 whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

function MessageContent({ content }: { content: string }) {
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-1">
      {parts.map((part, idx) => {
        const key = `part-${idx}`;
        if (part.startsWith("```")) {
          const lines = part.slice(3).split("\n");
          const lang = lines[0].trim();
          const code = lines.slice(1, -1).join("\n");
          return <CodeBlock key={key} code={code} language={lang || "code"} />;
        }
        if (!part.trim()) return null;
        return (
          <div
            key={key}
            className="text-sm leading-relaxed whitespace-pre-wrap"
          >
            {part}
          </div>
        );
      })}
    </div>
  );
}

function TypewriterText({
  text,
  onDone,
}: { text: string; onDone: () => void }) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
        onDone();
      }
    }, 8);
    return () => clearInterval(interval);
  }, [text, onDone]);

  return <MessageContent content={displayed} />;
}

const SESSIONS_KEY = "ai-cto-chat-sessions";

function parseSessions(raw: ChatSession[]): ChatSession[] {
  return raw.map((s) => ({
    ...s,
    createdAt: new Date(s.createdAt),
    messages: s.messages.map((m) => ({
      ...m,
      timestamp: new Date(m.timestamp),
    })),
  }));
}

export default function ChatPage() {
  const { identity } = useInternetIdentity();
  const principalStr = identity?.getPrincipal().toString() ?? "anonymous";
  const storage = getScopedStorage(principalStr);

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = parseSessions(storage.load<ChatSession[]>(SESSIONS_KEY, []));
    if (saved.length === 0) {
      const initial: ChatSession = {
        id: crypto.randomUUID(),
        title: "New Chat",
        messages: [
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content: AI_RESPONSES.default,
            timestamp: new Date(),
          },
        ],
        createdAt: new Date(),
      };
      return [initial];
    }
    return saved;
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(
    sessions[0]?.id ?? "",
  );
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(
    null,
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ?? sessions[0];

  const messageCount = activeSession?.messages.length ?? 0;
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll when message count changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageCount]);

  const persistSessions = (updated: ChatSession[]) => {
    setSessions(updated);
    storage.save(SESSIONS_KEY, updated);
  };

  const createNewSession = () => {
    const session: ChatSession = {
      id: crypto.randomUUID(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
    };
    const updated = [session, ...sessions];
    persistSessions(updated);
    setActiveSessionId(session.id);
  };

  const deleteSession = (id: string) => {
    const updated = sessions.filter((s) => s.id !== id);
    persistSessions(updated);
    if (activeSessionId === id && updated.length > 0) {
      setActiveSessionId(updated[0].id);
    }
  };

  const handleStreamDone = useCallback(() => {
    setStreamingMessageId(null);
    setIsGenerating(false);
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || isGenerating) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    const sessionTitle =
      input.trim().slice(0, 40) + (input.trim().length > 40 ? "..." : "");
    const aiResponse = getAIResponse(input.trim());
    const aiMessageId = crypto.randomUUID();
    const aiMessage: Message = {
      id: aiMessageId,
      role: "assistant",
      content: aiResponse,
      timestamp: new Date(),
    };

    setInput("");
    setIsGenerating(true);
    setStreamingMessageId(aiMessageId);

    const updated = sessions.map((s) => {
      if (s.id !== activeSessionId) return s;
      return {
        ...s,
        title: s.messages.length === 0 ? sessionTitle : s.title,
        messages: [...s.messages, userMessage, aiMessage],
      };
    });
    persistSessions(updated);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col border-r border-border bg-sidebar/80 shrink-0">
        <div className="flex items-center justify-between px-3 py-3.5 border-b border-border">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Chats
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 hover:bg-primary/10 hover:text-primary"
            onClick={createNewSession}
            data-ocid="chat.new_session_button"
          >
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-2 py-2">
          <div className="space-y-0.5">
            {sessions.map((session, idx) => (
              <button
                key={session.id}
                type="button"
                data-ocid={`chat.session.item.${idx + 1}`}
                className={cn(
                  "group w-full flex items-center gap-2 rounded-lg px-2.5 py-2 cursor-pointer transition-all duration-200 text-left",
                  activeSessionId === session.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
                onClick={() => setActiveSessionId(session.id)}
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                <span className="text-xs font-medium flex-1 truncate">
                  {session.title}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(session.id);
                  }}
                  className="hidden group-hover:flex h-5 w-5 items-center justify-center rounded hover:bg-destructive/20 hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-background/80">
          <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center">
            <Bot className="h-3.5 w-3.5 text-primary" />
          </div>
          <div>
            <div className="text-sm font-medium">AI CTO Engineer</div>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
              <span className="text-xs text-muted-foreground">Online</span>
            </div>
          </div>
          <div className="ml-auto">
            <Badge
              variant="outline"
              className="text-xs border-primary/30 text-primary"
            >
              GPT-4 Turbo
            </Badge>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 px-4 py-4 scrollbar-thin">
          <div className="max-w-3xl mx-auto space-y-4">
            <AnimatePresence initial={false}>
              {activeSession?.messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "flex gap-3",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full mt-1",
                      msg.role === "user" ? "bg-primary/20" : "bg-muted",
                    )}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Bot className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-xl px-4 py-3",
                      msg.role === "user"
                        ? "bg-primary/20 border border-primary/20 text-foreground"
                        : "bg-card border border-border text-foreground",
                    )}
                  >
                    {msg.role === "assistant" &&
                    streamingMessageId === msg.id ? (
                      <TypewriterText
                        text={msg.content}
                        onDone={handleStreamDone}
                      />
                    ) : (
                      <MessageContent content={msg.content} />
                    )}
                    <div className="mt-2 text-xs text-muted-foreground/60">
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isGenerating && !streamingMessageId && (
              <div className="flex gap-3">
                <div className="h-7 w-7 rounded-full bg-muted flex items-center justify-center">
                  <Bot className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="bg-card border border-border rounded-xl px-4 py-3">
                  <div className="flex gap-1.5 items-center h-5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="px-4 py-4 border-t border-border bg-background/80">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2 items-end">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask your AI CTO anything... (Shift+Enter for new line)"
                className="flex-1 min-h-[52px] max-h-36 resize-none bg-card border-border/60 text-sm focus:ring-primary/30 scrollbar-thin"
                data-ocid="chat.input"
              />
              <Button
                onClick={() => void sendMessage()}
                disabled={!input.trim() || isGenerating}
                size="icon"
                className="h-[52px] w-[52px] shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 glow-blue"
                data-ocid="chat.submit_button"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground text-center">
              AI responses are simulated for demo purposes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
