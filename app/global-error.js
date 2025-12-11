'use client'

import * as Sentry from "@sentry/nextjs";
import Error from "next/error";

export default function GlobalError({ error }) {
  Sentry.captureException(error);

  return (
    <html>
      <body>
        {/* This is the default Next.js error component but you can use your own custom error page. */}
        <Error statusCode={error.statusCode || 500} />
      </body>
    </html>
  );
}
