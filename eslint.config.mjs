import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Salida generada por el build de Cloudflare
    ".open-next/**",
    ".wrangler/**",
    // Perfiles de Chrome para renderizar piezas de marketing: traen código de extensiones que no es nuestro
    "chrome-prof-*/**",
  ]),
]);

export default eslintConfig;
