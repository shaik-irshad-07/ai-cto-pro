import {
  Outlet,
  createRootRoute,
  createRoute,
  redirect,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminPage from "./pages/AdminPage";
import AppBuilderPage from "./pages/AppBuilderPage";
import BillingPage from "./pages/BillingPage";
import ChatPage from "./pages/ChatPage";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import ProjectsPage from "./pages/ProjectsPage";
import SaasGeneratorPage from "./pages/SaasGeneratorPage";
import WebsiteBuilderPage from "./pages/WebsiteBuilderPage";
import WebsiteClonerPage from "./pages/WebsiteClonerPage";

// ─── Auth Guard Component ────────────────────────
function AuthGuard() {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    throw redirect({ to: "/login" });
  }

  return <Outlet />;
}

// ─── Root Route ──────────────────────────────────
const rootRoute = createRootRoute({
  component: Outlet,
});

// ─── Public Routes ───────────────────────────────
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

// ─── Admin Routes (no auth guard — use localStorage) ─────────────
const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin-login",
  component: AdminLoginPage,
});

// Admin page wraps itself with its own localStorage auth check
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

// ─── Auth Guard Route ────────────────────────────
const authGuardRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth-guard",
  component: AuthGuard,
});

// ─── Layout Route ────────────────────────────────
const layoutRoute = createRoute({
  getParentRoute: () => authGuardRoute,
  id: "layout",
  component: Layout,
});

// ─── Protected Routes ────────────────────────────
const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const chatRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/chat",
  component: ChatPage,
});

const websiteBuilderRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/website-builder",
  component: WebsiteBuilderPage,
});

const websiteClonerRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/website-cloner",
  component: WebsiteClonerPage,
});

const appBuilderRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/app-builder",
  component: AppBuilderPage,
});

const saasGeneratorRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/saas-generator",
  component: SaasGeneratorPage,
});

const projectsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/projects",
  component: ProjectsPage,
});

const billingRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/billing",
  component: BillingPage,
});

// ─── Route Tree ──────────────────────────────────
export const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  adminLoginRoute,
  adminRoute,
  authGuardRoute.addChildren([
    layoutRoute.addChildren([
      dashboardRoute,
      chatRoute,
      websiteBuilderRoute,
      websiteClonerRoute,
      appBuilderRoute,
      saasGeneratorRoute,
      projectsRoute,
      billingRoute,
    ]),
  ]),
]);
