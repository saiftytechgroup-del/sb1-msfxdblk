import type { LinksFunction, MetaFunction } from "@remix-run/node";
import { Links, LiveReload, Meta, Outlet, Scripts, ScrollRestoration } from "@remix-run/react";
import styles from "./tailwind.css?url";

export const links: LinksFunction = () => [{ rel: "stylesheet", href: styles }];
export const meta: MetaFunction = () => ([
  { title: "SiteSafetyQR — QR-first Safety Hub" },
  { name: "description", content: "Convert visitors to early-access leads for a QR-first jobsite safety hub." },
  { property: "og:title", content: "SiteSafetyQR — QR-first Safety Hub" },
  { property: "og:description", content: "Keep jobsites compliant with QR posters, PIN access, and digital acknowledgments." }
]);

export default function Root() {
  return (
    <html lang="en">
      <head><Meta /><Links /></head>
      <body className="bg-brand-bg text-white antialiased">
        <Outlet />
        <ScrollRestoration /><Scripts /><LiveReload />
      </body>
    </html>
  );
}