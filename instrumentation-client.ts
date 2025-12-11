import * as Sentry from "@sentry/nextjs";

export function register() {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 1.0,
    debug: false,
    replaysOnErrorSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,
    integrations: [Sentry.browserTracingIntegration()],
    tracePropagationTargets: ["localhost", /^https:\/\/testyara\.ir\/api/], // Replace with your actual domain
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
