import { Toaster } from "@/components/ui/sonner";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { routeTree } from "./routeTree";

// Apply dark mode globally
if (typeof document !== "undefined") {
  document.documentElement.classList.add("dark");
}

const router = createRouter({
  routeTree,
  context: {
    auth: undefined as ReturnType<typeof useInternetIdentity> | undefined,
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function InnerApp() {
  const auth = useInternetIdentity();
  return (
    <>
      <RouterProvider router={router} context={{ auth }} />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.14 0.018 264)",
            border: "1px solid oklch(1 0 0 / 10%)",
            color: "oklch(0.95 0.01 240)",
          },
        }}
      />
    </>
  );
}

export default InnerApp;
