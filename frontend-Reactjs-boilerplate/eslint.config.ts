import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginReact from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import eslintPluginUnusedImports from 'eslint-plugin-unused-imports';
import type { Linter } from 'eslint';

const config: Linter.Config[] = [
  { ignores: ['dist', 'build', 'node_modules'] },
  {
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: 2020,
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: './tsconfig.json',
      },
    },

    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'unused-imports': eslintPluginUnusedImports,
      '@typescript-eslint': tseslint.plugin,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Unused imports
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],

      // Console statements
      'no-console': ['error', { allow: ['warn', 'error'] }],

      // Unused variables
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_',
        },
      ],
      'no-unused-vars': 'off', // Turn off base rule as it can report incorrect errors

      // Empty functions
      'no-empty-function': 'off',
      '@typescript-eslint/no-empty-function': 'warn',

      // React JSX rules
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/prop-types': 'off', // TypeScript handles this

      // TypeScript specific rules
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-var-requires': 'error',

      // Import/Export rules
      'prefer-const': 'error',
      'no-var': 'error',

      // Code style
      quotes: ['error', 'single', { avoidEscape: true }],
      semi: ['error', 'always'],
      'comma-dangle': ['error', 'always-multiline'],
      'object-curly-spacing': ['error', 'always'],

      // React specific
      'react/jsx-filename-extension': ['warn', { extensions: ['.jsx', '.tsx'] }],
      'react/jsx-props-no-spreading': 'off',
      'react/require-default-props': 'off',
    },
  },
  {
    files: ['**/*.{js,jsx}'],
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
    },
  },
];

export default config;

// import js from '@eslint/js';
// import globals from 'globals';
// import tseslint from 'typescript-eslint';
// import pluginReact from 'eslint-plugin-react';
// import reactHooks from 'eslint-plugin-react-hooks';
// import reactRefresh from 'eslint-plugin-react-refresh';
// import eslintPluginUnusedImports from 'eslint-plugin-unused-imports';

// const config = [
//   { ignores: ['dist', 'build', 'node_modules', '.vite', 'coverage'] },
//   {
//     files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
//     languageOptions: {
//       globals: globals.browser,
//       ecmaVersion: 2020,
//     },
//   },
//   js.configs.recommended,
//   ...tseslint.configs.recommended,
//   pluginReact.configs.flat.recommended,
//   {
//     files: ['**/*.{ts,tsx}'],
//     languageOptions: {
//       parser: tseslint.parser,
//       parserOptions: {
//         ecmaVersion: 'latest',
//         sourceType: 'module',
//         ecmaFeatures: {
//           jsx: true,
//         },
//       },
//     },
//     settings: {
//       react: {
//         version: 'detect',
//       },
//     },
//     plugins: {
//       'react-hooks': reactHooks,
//       'react-refresh': reactRefresh,
//       'unused-imports': eslintPluginUnusedImports,
//       '@typescript-eslint': tseslint.plugin,
//     },
//     rules: {
//       ...reactHooks.configs.recommended.rules,
//       'react-refresh/only-export-components': [
//         'warn',
//         { allowConstantExport: true },
//       ],

//       // Unused imports
//       'unused-imports/no-unused-imports': 'error',
//       'unused-imports/no-unused-vars': [
//         'warn',
//         {
//           vars: 'all',
//           varsIgnorePattern: '^_',
//           args: 'after-used',
//           argsIgnorePattern: '^_',
//         },
//       ],

//       // Console statements
//       'no-console': ['error', { allow: ['warn', 'error'] }],

//       // Unused variables
//       '@typescript-eslint/no-unused-vars': [
//         'error',
//         {
//           vars: 'all',
//           args: 'after-used',
//           ignoreRestSiblings: true,
//           varsIgnorePattern: '^_',
//           argsIgnorePattern: '^_',
//         },
//       ],
//       'no-unused-vars': 'off', // Turn off base rule as it can report incorrect errors

//       // Empty functions
//       'no-empty-function': 'off',
//       '@typescript-eslint/no-empty-function': 'warn',

//       // React JSX rules
//       'react/react-in-jsx-scope': 'off',
//       'react/jsx-uses-react': 'off',
//       'react/prop-types': 'off', // TypeScript handles this

//       // TypeScript specific rules (non-type-aware)
//       '@typescript-eslint/explicit-function-return-type': 'off',
//       '@typescript-eslint/explicit-module-boundary-types': 'off',
//       '@typescript-eslint/no-explicit-any': 'warn',
//       '@typescript-eslint/no-var-requires': 'error',
//       '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
//       '@typescript-eslint/no-inferrable-types': 'error',
//       '@typescript-eslint/no-non-null-assertion': 'warn',

//       // Import/Export rules
//       'prefer-const': 'error',
//       'no-var': 'error',

//       // Code style (should work well with Prettier)
//       quotes: ['error', 'single', { avoidEscape: true }],
//       semi: ['error', 'always'],
//       'comma-dangle': ['error', 'always-multiline'],
//       'object-curly-spacing': ['error', 'always'],

//       // React specific
//       'react/jsx-filename-extension': [
//         'warn',
//         { extensions: ['.jsx', '.tsx'] },
//       ],
//       'react/jsx-props-no-spreading': 'off',
//       'react/require-default-props': 'off',

//       // Additional React rules
//       'react/self-closing-comp': 'error',
//       'react/jsx-curly-brace-presence': [
//         'error',
//         { props: 'never', children: 'never' },
//       ],

//       // Security and best practices
//       'no-eval': 'error',
//       'no-implied-eval': 'error',
//       'no-new-func': 'error',
//       eqeqeq: ['error', 'always', { null: 'ignore' }],
//     },
//   },
//   {
//     files: ['**/*.{js,jsx}'],
//     rules: {
//       '@typescript-eslint/no-var-requires': 'off',
//     },
//   },
//   // Test files configuration
//   {
//     files: ['**/*.{test,spec}.{ts,tsx,js,jsx}', '**/__tests__/**/*'],
//     rules: {
//       '@typescript-eslint/no-explicit-any': 'off',
//       'no-console': ['error', { allow: ['warn', 'error'] }],
//     },
//   },
// ];

// export default config;

// import js from '@eslint/js'
// import globals from 'globals'
// import reactHooks from 'eslint-plugin-react-hooks'
// import reactRefresh from 'eslint-plugin-react-refresh'
// import tseslint from 'typescript-eslint'
// import { defineConfig, globalIgnores } from 'eslint/config'

// export default defineConfig([
//   globalIgnores(['dist']),
//   {
//     files: ['**/*.{ts,tsx}'],
//     extends: [
//       js.configs.recommended,
//       tseslint.configs.recommended,
//       reactHooks.configs['recommended-latest'],
//       reactRefresh.configs.vite,
//     ],
//     languageOptions: {
//       ecmaVersion: 2020,
//       globals: globals.browser,
//     },
//   },
// ])
