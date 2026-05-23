import config from "ultracite/prettier";

// eslint-disable-next-line import-x/no-anonymous-default-export
export default {
  ...config,
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
  plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
};
