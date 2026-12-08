// @ts-check
import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default defineConfig(
  { ignores: ["dist/", ".astro/", "node_modules/", "playwright-report/", "test-results/"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  { files: ["**/*.{ts,tsx}"], extends: [reactHooks.configs.flat.recommended] },
  {
    files: ["scripts/**", "*.config.{js,mjs,ts}"],
    languageOptions: { globals: globals.node },
  },
);
