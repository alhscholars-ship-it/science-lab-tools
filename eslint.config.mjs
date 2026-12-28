import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "deploy/**",
    "next-env.d.ts",
    "android-advance/**",
    "src/prisma/contract.d.ts",
    "src/prisma/contract.json",
  ]),
]);

export default eslintConfig;
