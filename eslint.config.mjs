import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

// eslint-config-next levert nog eslintrc-style configs; FlatCompat vertaalt die
// naar flat config. Zonder deze wrapper faalt `next build` op
// "nextVitals is not iterable" / "Plugin \"\" not found".
const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "node_modules/**",
      // Design-handoff bronbestanden, geen onderdeel van de app.
      "_design_extracted/**",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Payload geeft ongetypeerde documenten terug; `any` is hier bewust.
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
  {
    // Seed-/migratiescripts importeren payload.config.ts rechtstreeks.
    files: ["scripts/**/*.ts"],
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
    },
  },
];

export default eslintConfig;
