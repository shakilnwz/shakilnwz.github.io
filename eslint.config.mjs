import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import boundaries from 'eslint-plugin-boundaries';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.astro/**',
    '.next/**',
    '.vite/**',
    'out/**',
    'dist/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'functions/**',
    'scripts/**',
    'src/assets/**',
    'next-env.d.ts',
  ]),
  {
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    plugins: {
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app/**/*' },
        {
          type: 'module',
          capture: ['moduleName'],
          pattern: 'src/modules/*/**/*',
        },
        { type: 'shared', pattern: 'src/shared/**/*' },
        { type: 'asset', pattern: 'src/assets/**/*' },
      ],
      'boundaries/files': [{ pattern: 'src/env.ts', category: 'env' }],
    },
    rules: {
      complexity: ['error', 10],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            {
              from: { element: { type: 'app' } },
              allow: {
                to: [
                  { element: { types: ['app', 'shared', 'asset'] } },
                  { element: { type: 'module', internalPath: 'index.ts' } },
                  { file: { categories: 'env' } },
                ],
              },
            },
            {
              from: { element: { type: 'module' } },
              allow: {
                to: [
                  { element: { types: ['shared', 'asset'] } },
                  {
                    element: {
                      type: 'module',
                      captured: {
                        moduleName: '{{ from.element.captured.moduleName }}',
                      },
                    },
                  },
                ],
              },
            },
            {
              from: { element: { type: 'shared' } },
              allow: {
                to: [
                  { element: { types: ['shared', 'asset'] } },
                  { file: { categories: 'env' } },
                ],
              },
            },
          ],
        },
      ],
    },
  },
]);
