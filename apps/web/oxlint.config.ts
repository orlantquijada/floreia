import { defineConfig } from "oxlint";

import { base } from "@floreia/oxlint-config";
import astro from "ultracite/oxlint/astro";
import react from "ultracite/oxlint/react";

export default defineConfig({
  extends: [
    base,
    astro,
    react,
  ],
});
