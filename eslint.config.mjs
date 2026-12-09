// ESLint flat config — keeps AI-generated TypeScript clean and enforces
// Playwright locator best practices (accessibility-first, no XPath).
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

const locatorRestrictions = [
  {
    selector:
      "CallExpression[callee.property.name='locator'] > Literal[value=/^(xpath=|\\/\\/|\\.\\.\\/|\\(\\/\\/)/]",
    message:
      'XPath locators are banned. Use getByRole / getByLabel / getByPlaceholder / getByText / getByTestId (see docs/LOCATOR_GUIDELINES.md).',
  },
  {
    selector:
      "CallExpression[callee.property.name='locator'] > Literal[value=/:nth-child|:nth-of-type/]",
    message:
      'Positional CSS selectors are brittle. Use role/label-based locators or .filter({ hasText }).',
  },
  {
    selector: "CallExpression[callee.property.name='waitForTimeout']",
    message:
      'Hard waits cause flakiness. Use web-first assertions (expect(...).toBeVisible()) or waitFor().',
  },
];

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      'test-results/**',
      'playwright-report/**',
      'blob-report/**',
      '.auth/**',
      '.playwright-mcp/**',
      '.qa-progress/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-restricted-syntax': ['error', ...locatorRestrictions],
    },
  },
  {
    files: ['tests/**/*.ts', 'src/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-force-option': 'error',
      'playwright/no-element-handle': 'error',
      'playwright/no-eval': 'error',
      'playwright/no-page-pause': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/prefer-web-first-assertions': 'error',
      'playwright/no-raw-locators': ['warn', { allowed: ['[data-testid]'] }],
      // Assertions live in page objects / components helpers too
      'playwright/expect-expect': [
        'warn',
        { assertFunctionNames: ['expect*', 'assert*', 'verify*', 'should*'] },
      ],
    },
  },
  {
    // Traceability naming rule (QA 2026-12-10): every test title in feature specs and QA setup starts
    // with its exact test case ID, e.g. '04-SU-MOD-06: Module items are keyboard operable …'. Tags stay
    // in the `tag` option. Framework-only specs (tests/auth, tests/smoke) have no TC IDs and are exempt.
    files: ['tests/features/**/*.spec.ts', 'tests/setup/**/*.ts'],
    rules: {
      'playwright/valid-title': [
        'error',
        {
          mustMatch: {
            test: [
              '^\\d{2}-[A-Z]+-[A-Z]+-\\d{2}: \\S',
              'Test titles must start with the test case ID, e.g. "04-SU-MOD-06: Title"',
            ],
          },
        },
      ],
    },
  },
  {
    files: ['**/*.mjs', '**/*.js'],
    languageOptions: {
      globals: {
        process: 'readonly',
        console: 'readonly',
        URL: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        document: 'readonly',
        window: 'readonly',
        EventSource: 'readonly',
        fetch: 'readonly',
        AbortSignal: 'readonly',
      },
    },
  },
  prettier,
);
