export const runtime = "edge"; // Improves performance by using Edge functions

export async function GET() {
  const content = `User-agent: *
Disallow: /admin/
Disallow: /dashboard/
Disallow: /api/
Disallow: /auth/
Disallow: /cart/
Disallow: /checkout/
Disallow: /settings/
Disallow: /profile/
Disallow: /login/
Disallow: /register/

Allow: /

Sitemap: https://testyara.ir/sitemap.xml
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
