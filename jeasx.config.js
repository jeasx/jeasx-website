const NODE_ENV_IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export default {
  /** @type {() => Promise<import("esbuild").BuildOptions>} */
  ESBUILD_SERVER_OPTIONS: async () => {
    return {
      define: { "process.env.BUILD_ID": `"${Date.now().toString(36)}"` },
      loader: { ".svg": "text" },
      plugins: [
        (await import("@mdx-js/esbuild")).default({
          development: NODE_ENV_IS_DEVELOPMENT,
          jsxImportSource: "jsx-async-runtime",
          elementAttributeNameCase: "html",
          stylePropertyNameCase: "css",
          rehypePlugins: [(await import("rehype-prism-plus")).default],
        }),
      ],
    };
  },

  /** @type {() => import("esbuild").BuildOptions} */
  ESBUILD_BROWSER_OPTIONS: () => ({
    loader: { ".woff2": "file" },
  }),

  /** @type {() => Promise<import("bun").BuildConfig>} */
  BUN_SERVER_OPTIONS: async () => {
    return {
      define: { "process.env.BUILD_ID": `"${Date.now().toString(36)}"` },
      loader: { ".svg": "text" },
      plugins: [
        (await import("@mdx-js/esbuild")).default({
          development: NODE_ENV_IS_DEVELOPMENT,
          jsxImportSource: "jsx-async-runtime",
          elementAttributeNameCase: "html",
          stylePropertyNameCase: "css",
          rehypePlugins: [(await import("rehype-prism-plus")).default],
        }),
      ],
    };
  },

  /** @type {() => import("bun").BuildConfig} */
  BUN_BROWSER_OPTIONS: () => ({
    loader: { ".woff2": "file" },
  }),

  /** @type {() => import("fastify").FastifyServerOptions} */
  FASTIFY_SERVER_OPTIONS: () => ({
    logger: { level: NODE_ENV_IS_DEVELOPMENT ? "error" : "info" },
    // Remove Cache-Buster from url (e.g. /index~ms51921e.js)
    rewriteUrl: (req) => req.url.replace(/~[a-z0-9]*\./, "."),
  }),

  /** @type {() => import("@fastify/send").SendOptions} */
  FASTIFY_SEND_OPTIONS: () => ({
    immutable: !NODE_ENV_IS_DEVELOPMENT,
    maxAge: NODE_ENV_IS_DEVELOPMENT ? 0 : "365d",
  }),
};
