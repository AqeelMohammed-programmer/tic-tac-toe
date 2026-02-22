module.exports = {
  root: true,

  env: {
    browser: true,
    node: true,
    es2022: true,
  },

  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },

  settings: {
    react: {
      version: "detect",
    },
    "import/resolver": {
      node: {
        extensions: [".js", ".jsx", ".ts", ".tsx"],
      },
    },
  },

  plugins: [
    "react",
    "react-hooks",
    "import",
    "jsx-a11y",
    "unused-imports",
    "sonarjs",
  ],

  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:import/recommended",
    "plugin:jsx-a11y/recommended",
    "prettier",
  ],

  rules: {
    /* ======================
       🔥 Core Safety
    ====================== */
    "no-console": ["warn", { allow: ["warn", "error"] }],
    "no-debugger": "error",
    "no-alert": "error",
    "no-var": "error",
    "prefer-const": "error",
    eqeqeq: ["error", "always"],
    "no-implicit-coercion": "error",
    "no-return-await": "error",
    "no-unreachable": "error",
    "no-shadow": "error",
    curly: ["error", "all"],

    /* ======================
       🧹 Unused Code
    ====================== */
    "no-unused-vars": "error",
    "unused-imports/no-unused-imports": "error",
    "unused-imports/no-unused-vars": [
      "error",
      {
        vars: "all",
        varsIgnorePattern: "^_",
        args: "after-used",
        argsIgnorePattern: "^_",
      },
    ],

    /* ======================
       ⚛️ React Rules
    ====================== */
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",
    "react/jsx-key": "error",
    "react/jsx-no-duplicate-props": "error",
    "react/no-unstable-nested-components": "warn",
    "react/no-danger": "warn",

    /* ======================
       🪝 React Hooks
    ====================== */
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",

    /* ======================
       📦 Import Rules
    ====================== */
    "import/no-unresolved": "error",
    "import/no-duplicates": "error",
    "import/order": [
      "warn",
      {
        groups: [
          "builtin",
          "external",
          "internal",
          "parent",
          "sibling",
          "index",
        ],
        "newlines-between": "always",
      },
    ],

    /* ======================
       🧠 SonarJS (manual rules)
    ====================== */
    "sonarjs/cognitive-complexity": ["warn", 15],
    "sonarjs/no-duplicate-string": "warn",
    "sonarjs/no-identical-functions": "warn",

    /* ======================
       ♿ Accessibility
    ====================== */
    "jsx-a11y/anchor-is-valid": "warn",

    /* ======================
       🧱 Extra Strictness
    ====================== */
    "default-case": "warn",
    "no-multi-spaces": "error",
    "no-nested-ternary": "warn",
    complexity: ["warn", 10],
    "max-depth": ["warn", 4],
  },
};
