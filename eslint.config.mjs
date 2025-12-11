import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import globals from "globals/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});
const eslintConfig = [{
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts", "app/global-error.js"]
},
    // ...compat.extends("next/core-web-vitals", "next/typescript") 
    {
        files: ["**/*.{js,jsx,ts,tsx}"],
        settings: {
            react: {
                version: "detect",
            },
        },
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                },
                ecmaVersion: "latest",
                sourceType: "module",
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                console: "readonly",
                React: "readonly",
                NodeJS: "readonly",
                localStorage: "readonly",
                window: "readonly",
                document: "readonly",
                HTMLDivElement: "readonly",
                HTMLElement: "readonly",
                HTMLButtonElement: "readonly",
                HTMLInputElement: "readonly",
                HTMLSelectElement: "readonly",
                setInterval: "readonly",
                clearInterval: "readonly",
                MouseEvent: "readonly",
                DOMRect: "readonly",
            },
        },
        plugins: {
            react: pluginReact,
            "@typescript-eslint": tseslint.plugin,
        },
        rules: {
            ...js.configs.recommended.rules,
            ...pluginReact.configs.recommended.rules,
            "react/react-in-jsx-scope": "off",
            "no-unused-vars": "off", // Disable the base rule
            "@typescript-eslint/no-unused-vars": [
                "error",
                { "varsIgnorePattern": "^(_|EmbeddedAssetNode)", "argsIgnorePattern": "^(_|e|name|value)", "ignoreRestSiblings": true }
            ],
            // You might want to add more Next.js specific rules here later
        },
    },
    {
        files: ["next.config.js"],
        languageOptions: {
            sourceType: "commonjs",
            globals: {
                module: "writable",
                require: "readonly",
                ...globals.node,
            },
        },
    }
];

export default eslintConfig;