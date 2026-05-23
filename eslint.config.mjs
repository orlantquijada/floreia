/* eslint-disable import-x/no-rename-default */
import typescript from "@typescript-eslint/eslint-plugin";
import unusedImports from "eslint-plugin-unused-imports";
import { configs as astroConfigs } from "eslint-plugin-astro";
import core from "ultracite/eslint/core";
import astro from "ultracite/eslint/astro";
import react from "ultracite/eslint/react";

const astroFiles = "**/*.astro";

const astroLangOptions = astroConfigs["flat/base"].find((cfg) =>
  cfg.files?.includes(astroFiles)
)?.languageOptions;

// eslint-disable-next-line import-x/no-anonymous-default-export
export default [
  {
    ignores: [
      "**/*.json",
      "index.ts",
      "**/dist/**",
      "**/out/**",
      "**/.astro/**",
      "**/coverage/**",
      "**/.cache/**",
      "**/*.tsbuildinfo",
    ],
  },
  ...core,
  ...astro,
  {
    files: [astroFiles],
    languageOptions: astroLangOptions,
  },
  ...react,
  {
    plugins: {
      "@typescript-eslint": typescript,
    },
    rules: {
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "func-style": ["error", "declaration", { allowArrowFunctions: true }],
      "sonarjs/arrow-function-convention": "off",
      "sonarjs/file-header": "off",
    },
  },
  {
    files: [astroFiles, "**/*.svelte", "**/*.vue"],
    plugins: {
      "@typescript-eslint": typescript,
      "unused-imports": unusedImports,
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "no-unused-vars": "off",
      "prefer-const": "off",
      "unused-imports/no-unused-imports": "off",
    },
  },
];
