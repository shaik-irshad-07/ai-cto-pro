import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Check,
  Copy,
  FileCode,
  FolderTree,
  Loader2,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface AppOutput {
  structure: string;
  "setup.md": string;
  "main-file": { name: string; code: string };
}

const APP_OUTPUTS: Record<string, AppOutput> = {
  "react-web": {
    structure: `my-react-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── App.tsx           # Root component + providers
│   │   └── router.tsx        # TanStack Router config
│   ├── components/
│   │   ├── ui/               # shadcn/ui components
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   └── features/         # Feature-specific components
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useLocalStorage.ts
│   │   └── useDebounce.ts
│   ├── lib/
│   │   ├── api.ts            # API client setup
│   │   ├── queryClient.ts    # React Query config
│   │   └── utils.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── SettingsPage.tsx
│   ├── store/
│   │   └── useAppStore.ts    # Zustand global state
│   ├── types/
│   │   └── index.ts
│   ├── main.tsx
│   └── index.css
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts`,
    "setup.md": `# React Web App Setup Guide

## Prerequisites
- Node.js 18+ 
- pnpm 8+ (recommended) or npm

## Installation

\`\`\`bash
# Clone and install dependencies
git clone https://github.com/your-org/my-react-app
cd my-react-app
pnpm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your values

# Start development server
pnpm dev          # http://localhost:5173

# Build for production
pnpm build

# Preview production build
pnpm preview
\`\`\`

## Tech Stack
| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool |
| TanStack Router | Type-safe routing |
| TanStack Query | Server state |
| Zustand | Client state |
| Tailwind CSS | Styling |
| shadcn/ui | Component library |
| Zod | Schema validation |

## Environment Variables
\`\`\`env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=My App
\`\`\`

## Deployment (Vercel)
\`\`\`bash
npm i -g vercel
vercel --prod
\`\`\``,
    "main-file": {
      name: "src/app/App.tsx",
      code: `import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/queryClient'
import { routeTree } from './router'
import { Toaster } from 'sonner'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster position="bottom-right" />
    </QueryClientProvider>
  )
}`,
    },
  },
  "next.js": {
    structure: `my-nextjs-app/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx        # Dashboard shell with sidebar
│   │   ├── page.tsx          # Main dashboard
│   │   ├── analytics/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts
│   │   └── trpc/
│   │       └── [trpc]/
│   │           └── route.ts
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Landing page
│   └── globals.css
├── components/
│   ├── ui/                   # shadcn/ui
│   └── providers/
│       └── Providers.tsx
├── lib/
│   ├── auth.ts               # NextAuth config
│   ├── db.ts                 # Prisma client
│   ├── trpc/                 # tRPC setup
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── middleware.ts
├── next.config.ts
└── package.json`,
    "setup.md": `# Next.js 14 App Setup Guide

## Installation

\`\`\`bash
pnpm install
pnpm db:push        # Apply Prisma schema
pnpm db:seed        # Seed sample data
pnpm dev            # http://localhost:3000
\`\`\`

## Features
- ✅ App Router with Server Components
- ✅ NextAuth.js (Google + GitHub OAuth)
- ✅ Prisma ORM + PostgreSQL
- ✅ tRPC type-safe API
- ✅ Stripe subscriptions
- ✅ shadcn/ui components
- ✅ Dark mode with next-themes

## Database Setup (local)
\`\`\`bash
# Using Docker
docker run -d \\
  --name postgres-dev \\
  -e POSTGRES_PASSWORD=password \\
  -p 5432:5432 \\
  postgres:16

# Or use Supabase (free tier)
\`\`\`

## Environment Variables
\`\`\`env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
\`\`\``,
    "main-file": {
      name: "app/layout.tsx",
      code: `import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '@/components/providers/Providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: { default: 'My App', template: '%s | My App' },
  description: 'A modern Next.js application',
  openGraph: {
    type: 'website',
    siteName: 'My App',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}`,
    },
  },
  "react-native": {
    structure: `MyMobileApp/
├── app/                      # Expo Router screens
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Tab bar config
│   │   ├── index.tsx         # Home tab
│   │   ├── explore.tsx       # Explore tab
│   │   └── profile.tsx       # Profile tab
│   ├── (auth)/
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── _layout.tsx           # Root layout
│   └── +not-found.tsx
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   └── features/
├── hooks/
│   ├── useColorScheme.ts
│   └── useAuthSession.ts
├── lib/
│   ├── api.ts
│   └── storage.ts
├── stores/
│   └── useStore.ts
├── app.json
├── babel.config.js
├── package.json
└── tsconfig.json`,
    "setup.md": `# React Native (Expo) Setup Guide

## Prerequisites
- Node.js 18+
- Expo Go app on your device (for quick testing)
- Or: Android Studio / Xcode for emulators

## Installation

\`\`\`bash
pnpm install

# Start development server
pnpm start

# Run on platforms
pnpm android       # Android emulator
pnpm ios           # iOS simulator (Mac only)
pnpm web           # Web browser

# Build for production
eas build --platform all

# Submit to stores
eas submit
\`\`\`

## Tech Stack
| Tool | Purpose |
|------|---------|
| Expo SDK 51 | React Native framework |
| Expo Router | File-based navigation |
| React Native Reanimated | Smooth animations |
| NativeWind | Tailwind for RN |
| React Query | Data fetching |
| Zustand | State management |
| Expo SecureStore | Auth token storage |

## Key Features
- ✅ Dark/light mode
- ✅ Push notifications (Expo Notifications)
- ✅ Offline support
- ✅ Biometric authentication
- ✅ Camera & image picker
- ✅ TypeScript throughout`,
    "main-file": {
      name: "app/_layout.tsx",
      code: `import { Stack } from 'expo-router'
import { useColorScheme } from '@/hooks/useColorScheme'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/queryClient'
import { StatusBar } from 'expo-status-bar'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

// Prevent splash screen auto-hide
SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const colorScheme = useColorScheme()
  
  useEffect(() => {
    SplashScreen.hideAsync()
  }, [])

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: colorScheme === 'dark' ? '#0a0a0a' : '#fff',
            },
            headerTintColor: colorScheme === 'dark' ? '#fff' : '#000',
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="auto" />
      </QueryClientProvider>
    </GestureHandlerRootView>
  )
}`,
    },
  },
};

function CodeDisplay({ code, filename }: { code: string; filename: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Copied!");
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-muted/40 border-b border-border">
        <div className="flex items-center gap-2">
          <FileCode className="h-3.5 w-3.5 text-green-400" />
          <span className="text-xs font-mono text-muted-foreground">
            {filename}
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
      <pre className="p-4 overflow-x-auto scrollbar-thin bg-card max-h-72">
        <code className="code-block text-xs text-foreground/90 whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

export default function AppBuilderPage() {
  const [description, setDescription] = useState(
    "A food delivery app with restaurant listings, cart, and real-time order tracking",
  );
  const [framework, setFramework] = useState("react-web");
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<AppOutput | null>(null);

  const handleGenerate = async () => {
    if (!description.trim()) return;
    setIsGenerating(true);
    setOutput(null);

    await new Promise((r) => setTimeout(r, 2000));

    setOutput(APP_OUTPUTS[framework] ?? APP_OUTPUTS["react-web"]);
    setIsGenerating(false);
    toast.success("App scaffold generated!");
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
          <Smartphone className="h-5 w-5 text-green-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold">App Builder</h1>
          <p className="text-sm text-muted-foreground">
            Generate React, Next.js, or React Native apps
          </p>
        </div>
        <Badge
          variant="outline"
          className="ml-auto border-green-500/30 text-green-400"
        >
          AI Powered
        </Badge>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Describe your app</Label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. A task management app with real-time collaboration, notifications, and Kanban board..."
            className="min-h-[100px] resize-none bg-background border-border/60 text-sm"
            data-ocid="app_builder.textarea"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Framework</Label>
          <Select value={framework} onValueChange={setFramework}>
            <SelectTrigger className="bg-background border-border/60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="react-web">
                ⚛️ React Web (Vite + TanStack)
              </SelectItem>
              <SelectItem value="next.js">
                🔺 Next.js 14 (App Router)
              </SelectItem>
              <SelectItem value="react-native">
                📱 React Native (Expo SDK 51)
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={handleGenerate}
          disabled={!description.trim() || isGenerating}
          className="w-full h-11 bg-green-500/80 text-white hover:bg-green-500 font-semibold"
          style={{ boxShadow: "0 0 20px oklch(0.65 0.2 140 / 40%)" }}
          data-ocid="app_builder.submit_button"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating app...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate App
            </>
          )}
        </Button>
      </div>

      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-green-500/20 bg-green-500/5 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Loader2 className="h-4 w-4 text-green-400 animate-spin" />
              <span className="text-sm font-medium text-green-400">
                Building your app...
              </span>
            </div>
            <div className="space-y-2">
              {[
                "Planning architecture",
                "Setting up project structure",
                "Configuring TypeScript",
                "Installing dependencies",
                "Writing components",
                "Adding routing & state",
              ].map((step, idx) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.3 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                  {step}...
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {output && !isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <FolderTree className="h-4 w-4 text-green-400" />
              <h2 className="text-sm font-semibold">Generated App</h2>
              <Badge
                variant="outline"
                className="text-xs border-green-500/30 text-green-400"
              >
                Ready
              </Badge>
            </div>

            <Tabs defaultValue="structure">
              <TabsList className="bg-muted/40 p-1 h-auto">
                <TabsTrigger value="structure" className="text-xs">
                  <FolderTree className="mr-1.5 h-3 w-3" />
                  Structure
                </TabsTrigger>
                <TabsTrigger value="setup" className="text-xs">
                  <FileCode className="mr-1.5 h-3 w-3" />
                  Setup Guide
                </TabsTrigger>
                <TabsTrigger value="main" className="text-xs">
                  <FileCode className="mr-1.5 h-3 w-3" />
                  Main File
                </TabsTrigger>
              </TabsList>
              <TabsContent value="structure">
                <CodeDisplay
                  code={output.structure}
                  filename="Project Structure"
                />
              </TabsContent>
              <TabsContent value="setup">
                <CodeDisplay code={output["setup.md"]} filename="setup.md" />
              </TabsContent>
              <TabsContent value="main">
                <CodeDisplay
                  code={output["main-file"].code}
                  filename={output["main-file"].name}
                />
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </AnimatePresence>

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
