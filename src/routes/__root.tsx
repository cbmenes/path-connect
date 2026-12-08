import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { useEffect } from "react";
import { Toaster } from "sonner";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { installAnalytics, loadAnalyticsScript } from "@/lib/analytics";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/brand";
import { installLegacyWebViewShim } from "@/lib/path-connect/legacy-webview";
import { applyNativeIosSafeArea } from "@/lib/path-connect/native-shell";
import { listenAndroidBackButton } from "@/lib/path-connect/android-back";
import { armSplashWatchdog } from "@/lib/path-connect/splash";
import appCss from "../styles.css?url";
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 8_000, retry: 1 } },
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content: APP_DESCRIPTION,
      },
      { name: "theme-color", content: "#f6efe4" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
    ],
  }),
  component: Root,
});

function Root() {
  if (typeof window !== "undefined") installAnalytics();
  useEffect(() => {
    loadAnalyticsScript();
    applyNativeIosSafeArea(document, window.location.protocol);
  }, []);
  useEffect(() => installLegacyWebViewShim(window), []);
  // If the game never reports it is ready, the launch splash still goes away.
  useEffect(() => armSplashWatchdog(), []);
  useEffect(() => {
    let disposed = false;
    let remove: (() => void) | undefined;
    void listenAndroidBackButton().then((fn) => {
      if (disposed) fn();
      else remove = fn;
    });
    return () => {
      disposed = true;
      remove?.();
    };
  }, []);
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            <Outlet />
            <Toaster richColors position="top-center" />
          </QueryClientProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
