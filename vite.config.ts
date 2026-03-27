import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { defineConfig } from 'vite-plus'

// https://vite.dev/config/
export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    bracketSameLine: true,
    semi: false,
    singleAttributePerLine: true,
    singleQuote: true,
    sortImports: {
      order: 'asc',
    },
    sortTailwindcss: {
      attributes: [],
      preserveWhitespace: false,
      preserveDuplicates: false,
    },
  },
  lint: {
    plugins: ['eslint', 'import', 'typescript', 'unicorn', 'oxc', 'vue', 'vitest'],
    env: {
      browser: true,
    },
    categories: {
      correctness: 'error',
      suspicious: 'warn',
      perf: 'warn',
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      // #region eslint
      'arrow-body-style': [
        'error',
        'as-needed',
        {
          requireReturnForObjectLiteral: false,
        },
      ],
      'array-callback-return': [
        'error',
        {
          allowImplicit: true,
          allowVoid: true,
        },
      ],
      'default-case': 'error',
      'default-case-last': 'error',
      'default-param-last': 'error',
      eqeqeq: 'error',
      'func-style': ['error', 'declaration'],
      'max-lines': [
        'warn',
        {
          max: 300,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
      'max-lines-per-function': [
        'warn',
        {
          max: 30,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
      'no-alert': 'error',
      'no-await-in-loop': 'error',
      'no-bitwise': 'error',
      'no-case-declarations': 'error',
      'no-console': 'warn',
      'no-duplicate-imports': 'error',
      'no-else-return': [
        'error',
        {
          allowElseIf: false,
        },
      ],
      'no-empty': [
        'error',
        {
          allowEmptyCatch: true,
        },
      ],
      'no-eq-null': 'error',
      'no-fallthrough': 'error',
      'no-inline-comments': 'error',
      'no-lone-blocks': 'error',
      'no-lonely-if': 'error',
      'no-nested-ternary': 'error',
      'no-new-wrappers': 'error',
      'no-redeclare': 'error',
      'no-return-assign': 'error',
      'no-self-compare': 'error',
      'no-template-curly-in-string': 'error',
      'no-unexpected-multiline': 'error',
      'no-unmodified-loop-condition': 'error',
      'no-unneeded-ternary': 'error',
      'no-unreachable': 'error',
      'no-var': 'error',
      'no-void': 'error',
      'operator-assignment': 'error',
      'prefer-const': [
        'error',
        {
          destructuring: 'all',
        },
      ],
      'prefer-destructuring': 'error',
      'prefer-object-has-own': 'error',
      'prefer-object-spread': 'error',
      'require-await': 'error',
      yoda: [
        'error',
        'always',
        {
          exceptRange: true,
          onlyEquality: false,
        },
      ],
      // #endregion
      // #region import
      'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
      'import/exports-last': 'error',
      'import/first': 'error',
      'import/no-absolute-path': 'error',
      'import/no-cycle': 'error',
      'import/no-duplicates': 'error',
      'import/no-self-import': 'error',
      'import/no-unassigned-import': 'off',
      // #endregion
      // #region oxc
      'oxc/approx-constant': 'error',
      'oxc/bad-bitwise-operator': 'error',
      'oxc/branches-sharing-code': 'error',
      'oxc/misrefactored-assign-op': 'error',
      'oxc/no-barrel-file': 'error',
      'oxc/no-const-enum': 'error',
      // #endregion
      // #region typescript
      'typescript/array-type': 'error',
      'typescript/dot-notation': 'error',
      'typescript/no-empty-interface': 'warn',
      'typescript/no-empty-object-type': 'warn',
      'typescript/no-explicit-any': [
        'error',
        {
          fixToUnknown: true,
          ignoreRestArgs: true,
        },
      ],
      'typescript/no-inferrable-types': 'error',
      'typescript/no-invalid-void-type': 'error',
      'typescript/require-await': 'error',
      'typescript/strict-void-return': 'error',
      // #endregion
      // #region vue
      'vue/define-emits-declaration': ['error', 'type-based'],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/no-import-compiler-macros': 'error',
      'vue/no-lifecycle-after-await': 'error',
      'vue/no-required-prop-with-default': 'error',
      'vue/prefer-import-from-vue': 'error',
      'vue/require-default-export': 'error',
      'vue/require-typed-ref': 'error',
      'vue/valid-define-emits': 'error',
      'vue/valid-define-props': 'error',
      // #endregion
    },
  },
  plugins: [vue(), vueJsx(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
