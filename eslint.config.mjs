// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";
import importPlugin from "eslint-plugin-import";

import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.config({
    extends: ["next/core-web-vitals", "next/typescript", "prettier"],
    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".jsx", ".ts", ".tsx"],
        },
      },
    },
    plugins: {
      import: importPlugin,
    },
    rules: {
      semi: ["error"],
      "no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Report modules with unused exports (e.g., components exported but never imported anywhere)
      "import/no-unused-modules": [
        "error",
        {
          unusedExports: true,
          missingExports: true,
          ignoreExports: [
            "**/*.stories.*",
            "**/*.test.*",
            "**/*.spec.*",
            "next.config.*",
          ],
        },
      ],
    },
  }),
  ...storybook.configs["flat/recommended"],
];

export default eslintConfig;
