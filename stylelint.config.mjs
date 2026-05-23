// eslint-disable-next-line import-x/no-rename-default
import ultraciteStylelint from "ultracite/stylelint";

/** @type {import('stylelint').Config} */
const stylelintConfig = {
  ...ultraciteStylelint,
  ignoreFiles: [
    "**/*.{js,ts,mjs,cjs,json,md,astro,html,svg,ico,lock,yaml,yml}",
  ],
  rules: {
    ...ultraciteStylelint.rules,
    "at-rule-no-unknown": [true, { ignoreAtRules: ["theme"] }],
  },
};

export default stylelintConfig;
