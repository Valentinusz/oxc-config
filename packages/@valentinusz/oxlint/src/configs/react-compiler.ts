import type { OxlintConfig } from 'oxlint';
import { oxlintConfigReact } from '#lib/configs/react.ts';

export const oxlintConfigReactCompiler = {
  extends: [oxlintConfigReact],
  rules: {
    // React Compiler memoizes values, functions, JSX, and default props in compiled components.
    'react/jsx-no-constructed-context-values': 'off',
    'react/no-object-type-as-default-prop': 'off',
    'react-perf/jsx-no-jsx-as-prop': 'off',
    'react-perf/jsx-no-new-array-as-prop': 'off',
    'react-perf/jsx-no-new-function-as-prop': 'off',
    'react-perf/jsx-no-new-object-as-prop': 'off',
  },
} satisfies OxlintConfig;
