import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['./tests/env.setup.ts'],
    pool: 'forks',
    fileParallelism: false,
    include: ['tests/**/*.test.ts'],
    exclude: ['dist/**', 'tests/**/*.js', 'tests/**/*.d.ts', 'tests/**/*.map'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'tests/',
        'dist/',
        '**/*.test.ts',
        '**/*.spec.ts',
      ],
    },
  },
  esbuild: {
    target: 'node18',
  },
});
