import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import nextPlugin from '@next/eslint-plugin-next';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default [
  // Global ignores
  {
    ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/**', 'videos/**', 'img/**', 'strapi-backend/**', 'dist/**', 'tailwind.config.js']
  },

  // JavaScript recommended rules
  js.configs.recommended,

  // TypeScript recommended rules
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts', '**/*.tsx', '!app/ui/home/top-element.tsx', '!**/*.mjs'], // Exclude config files
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: process.cwd(), // Use process.cwd() instead of __dirname
      },
      globals: {
        ...globals.browser,
        ...globals.node
      },
    },
    settings: {
      react: {
        version: 'detect'
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      react: react,
      'react-hooks': reactHooks,
      '@next/next': nextPlugin,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      // General ESLint rules
      'indent': 'off', // Handled by Prettier
      'linebreak-style': ['error', 'unix'], // Changed from "windows" to "unix"
      'quotes': ['error', 'single'],
      'semi': ['error', 'always'],
      'no-trailing-spaces': 'error',
      'eol-last': ['error', 'always'],
      'no-multiple-empty-lines': ['error', { 'max': 1, 'maxEOF': 0 }],
      'space-before-function-paren': ['error', {
        'anonymous': 'never',
        'named': 'never',
        'asyncArrow': 'always'
      }],
      'object-curly-spacing': ['error', 'always'],
      'array-bracket-spacing': ['error', 'never'],
      'comma-spacing': ['error', { 'before': false, 'after': true }],
      'key-spacing': ['error', { 'beforeColon': false, 'afterColon': true }],
      'space-infix-ops': 'error',
      'space-before-blocks': 'error',
      'keyword-spacing': ['error', { 'before': true, 'after': true }],

      // TypeScript specific rules
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'error', // Keep this to prevent `any` usage
      '@typescript-eslint/no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }],
      'no-unused-vars': 'off', // Disable base ESLint no-unused-vars

      // React specific rules
      'react/react-in-jsx-scope': 'off', // Not needed with Next.js 13+
      'react/jsx-filename-extension': [1, { 'extensions': ['.tsx'] }],
      'react/prop-types': 'off', // Not needed with TypeScript

      // React Hooks rules
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // Next.js specific rules
      '@next/next/no-img-element': 'warn', // Warn about `<img>` without `next/image`
      '@next/next/no-html-link-for-pages': 'off', // Often disabled for flexible routing

      // JSX A11y rules
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/anchor-is-valid': ['error', {
        'components': ['Link'],
        'specialLink': ['hrefLeft', 'hrefRight'],
        'aspects': ['invalidHref', 'preferButton']
      }],

      // Other rules
      'no-console': 'warn',
    }
  },
  {
    files: ['**/*.mjs'],
    languageOptions: {
        parserOptions: {
            project: false, // Disable project for .mjs files
        },
    },
  }
];
