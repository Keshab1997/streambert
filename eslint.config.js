import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'node_modules/**', 'src/**/*.jsx'] },
  js.configs.recommended,
  {
    files: ['index.js', 'preload.js', 'popout-preload.js'],
    languageOptions: { sourceType: 'commonjs' },
  },
  {
    files: [
      'index.js',
      'preload.js',
      'popout-preload.js',
      'vite.config.js',
      'src/**/*.js',
      'test/**/*.js',
      'eslint.config.js',
    ],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-control-regex': 'off',
    },
  },
]
