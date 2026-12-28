import { readFile } from "node:fs/promises";

const NODE_ENV_IS_DEVELOPMENT = process.env.NODE_ENV === "development";

/**
 * Compiles MDX to JS. Works as a plugin for both esbuild and Bun.
 */
export async function mdx() {
  const { compile } = await import("@mdx-js/mdx");
  const { default: rehypePrismPlus } = await import("rehype-prism-plus");

  /** @type {import("@mdx-js/mdx").CompileOptions} */
  const options = {
    development: NODE_ENV_IS_DEVELOPMENT,
    jsxImportSource: "jsx-async-runtime",
    elementAttributeNameCase: "html",
    stylePropertyNameCase: "css",
    rehypePlugins: [rehypePrismPlus],
  };

  return {
    name: "mdx",
    setup(build) {
      build.onLoad({ filter: /\.mdx$/ }, async ({ path }) => {
        const value = await readFile(path, "utf8");
        try {
          return { contents: String(await compile({ path, value }, options)), loader: "js" };
        } catch (error) {
          // Report the position in the MDX file. Columns are zero-based.
          const { reason = String(error), line = 1, column = 1 } = error;
          const lineText = value.split(/\r?\n/)[line - 1];
          return {
            errors: [
              { text: reason, location: { file: path, line, column: column - 1, lineText } },
            ],
          };
        }
      });
    },
  };
}
