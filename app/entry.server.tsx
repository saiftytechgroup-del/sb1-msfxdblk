import { RemixServer } from "@remix-run/react";
import { renderToString } from "react-dom/server";
import dotenv from "dotenv";
import fs from "node:fs";

// Load .env.production if present (hosting), then .env for local dev.
// If the file is missing, we do NOT throw.
if (fs.existsSync(".env.production")) {
  dotenv.config({ path: ".env.production" });
}
dotenv.config();

export default function handleRequest(
  request: Request,
  status: number,
  headers: Headers,
  context: any
) {
  const markup = renderToString(<RemixServer context={context} url={request.url} />);
  headers.set("Content-Type", "text/html");
  return new Response("<!DOCTYPE html>" + markup, { status, headers });
}