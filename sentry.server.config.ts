import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1.0,

  // Setting this to true will print an error message to the console if the DSN is not set.
  // Note: This is equivalent to `debug: true` in `Sentry.init`
  debug: false,

  // You can remove this option if you're not using the Edge runtime
  integrations: [
    // Add your integrations here
  ],

  // ... other Sentry options
});

