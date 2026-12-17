import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig(({ mode }) => {
  const isProduction = mode === "production";
  const siteUrl = isProduction ? "https://metis.nandan.fyi" : "http://localhost:3000";

  return {
    worker: defineWorker({
      name: "metis",
      entrypoint: "vinext/server/fetch-handler",
      compatibilityDate: "2026-12-17",
      domains: isProduction ? ["metis.nandan.fyi"] : [],
      observability: { enabled: true },
      assets: {
        htmlHandling: "none",
        notFoundHandling: "none",
        runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
      },
      env: {
        ASSETS: bindings.assets(),
        DB: bindings.d1({
          id: "88a3a3ef-35a2-45d0-b201-1dc45e6d0ad2",
          name: "metis",
        }),
        BETTER_AUTH_SECRET: bindings.secret(),
        BETTER_AUTH_URL: bindings.text(siteUrl),
      },
    }),
  };
});
