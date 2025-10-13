// eslint.config.js

const js = require("@eslint/js");
const globals = require("globals");
const prettierConfig = require("eslint-config-prettier");

module.exports = [
  // 1. Global ignores
  {
    ignores: ["node_modules/"],
  },

  // 2. ESLint's recommended configuration
  js.configs.recommended,

  // 3. Your main configuration
  {
    languageOptions: {
      // Replaces parserOptions.ecmaVersion and env.es6
      ecmaVersion: "latest", // Equivalent to 2020+
      // Replaces parserOptions.sourceType
      sourceType: "module",
      // Replaces the "env" key
      globals: {
        ...globals.node, // for "env": { "node": true }
        ...globals.jest, // for "env": { "jest": true }
      },
    },
    // Your custom rules
    rules: {
      "no-unused-vars": "warn",
    },
  },

  // 4. Prettier configuration
  // This replaces "plugin:prettier/recommended" and MUST be the last element.

  //this line is just for testing
  //this line is just for testing
  prettierConfig,
];