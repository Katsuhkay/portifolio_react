import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import css from "@eslint/css";

// --- NOVAS IMPORTAÇÕES ---
import pluginReactHooks from "eslint-plugin-react-hooks";
import prettierConfig from "eslint-config-prettier";
import pluginPrettier from "eslint-plugin-prettier";
import pluginImport from "eslint-plugin-import";

export default tseslint.config(
  // Configuração base para todos os arquivos JS/TS/React
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    // Estende as configurações recomendadas
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      pluginReact.configs.flat.recommended,
    ],
    // Adiciona os novos plugins
    plugins: {
      "react-hooks": pluginReactHooks,
      "prettier": pluginPrettier,
      "import": pluginImport,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: {
        version: "detect", // Detecta a versão do React automaticamente
      },
    },
    // Adiciona as novas regras
    rules: {
      // Regras do Prettier
      "prettier/prettier": "error",
      // Regras dos Hooks do React
      ...pluginReactHooks.configs.recommended.rules,
      // Regra para ordenar as importações
      "import/order": [
        "warn",
        {
          "groups": [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "object",
            "type"
          ],
          "pathGroups": [
            {
              "pattern": "react",
              "group": "external",
              "position": "before"
            }
          ],
          "pathGroupsExcludedImportTypes": ["react"],
          "newlines-between": "always",
          "alphabetize": {
            "order": "asc",
            "caseInsensitive": true
          }
        }
      ]
    }
  },

  // Configurações para outros tipos de arquivo (JSON, Markdown, CSS)
  {
    files: ["**/*.json", "**/*.jsonc", "**/*.json5"],
    extends: [json.configs.recommended],
  },
  {
    files: ["**/*.md"],
    extends: [markdown.configs.recommended],
  },
  {
    files: ["**/*.css"],
    extends: [css.configs.recommended],
  },

  // --- IMPORTANTE: DEVE SER O ÚLTIMO ITEM ---
  // Desativa regras do ESLint que conflitam com o Prettier
  prettierConfig,
);
