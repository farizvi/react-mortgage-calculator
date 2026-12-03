import js from '@eslint/js'
import babelParser from '@babel/eslint-parser'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

const typescript = (isTSX) => ({
  parser: babelParser,
  parserOptions: {
    requireConfigFile: false,
    babelOptions: {
      plugins: [
        ['@babel/plugin-syntax-typescript', { isTSX }],
        ...(isTSX ? ['@babel/plugin-syntax-jsx'] : []),
      ],
    },
  },
})

export default [
  { ignores: ['dist/**', 'node_modules/**', '**/*.tsbuildinfo'] },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'no-undef': 'off',
      'no-unused-vars': 'off',
    },
  },
  { files: ['**/*.ts'], languageOptions: typescript(false) },
  { files: ['**/*.tsx'], languageOptions: typescript(true) },
]
