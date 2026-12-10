import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Pages link with plain <a> on purpose: every page is static, and a full load starts the
      // design kit's scripts (nav, forms, motion) fresh on each page.
      "@next/next/no-html-link-for-pages": "off",
      // The kit styles plain <img> elements with prebuilt WebP srcsets (scripts/build-photos.mjs).
      "@next/next/no-img-element": "off",
      // The kit's stylesheets load as plain files from public/assets, in the order the kit needs.
      "@next/next/no-css-tags": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "public/assets/**",
    "scripts/**",
  ]),
]);

export default eslintConfig;
