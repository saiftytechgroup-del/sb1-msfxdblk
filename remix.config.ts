import { defineConfig } from "@remix-run/dev";
export default defineConfig({
  ignoredRouteFiles: ["**/*.css", "**/*.test.*"],
  serverModuleFormat: "esm",
  future: { v3_routeConvention: true },
  publicPath: "/build/"
});