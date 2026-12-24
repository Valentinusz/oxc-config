import type { OxlintConfig } from 'oxlint';

export const jsdocStyle = {
  rules: {
    // ✅ jsdoc/no-bad-blocks
    // Reports block comments containing JSDoc tags with an invalid opening delimiter.
    // 🐛 Bug prevention. Documentation tools can skip malformed JSDoc blocks.
    'jsdoc/no-bad-blocks': 'error',

    // ✅ jsdoc/no-blank-blocks
    // Reports and optionally removes JSDoc blocks that contain only whitespace.
    'jsdoc/no-blank-blocks': 'error',

    // ✅ jsdoc/require-asterisk-prefix
    // Requires each line inside a JSDoc block to start with an asterisk.
    // 🏆 Best practice. Consistent prefixes make documentation easier to read.
    'jsdoc/require-asterisk-prefix': 'error',

    // ✅ jsdoc/require-hyphen-before-param-description
    // Requires a hyphen before a JSDoc parameter description.
    // 🏆 Best practice. Separators distinguish parameter names from descriptions.
    'jsdoc/require-hyphen-before-param-description': 'error',

    // ✅ jsdoc/require-template-description
    // Requires a description for @template tags.
    // 🏆 Best practice. Descriptions explain how generic type parameters are used.
    'jsdoc/require-template-description': 'error',

    // ✅ jsdoc/require-throws-description
    // Requires a description for @throws tags.
    'jsdoc/require-throws-description': 'error',

    // ✅ jsdoc/require-yields-description
    // Requires a description for @yields tags.
    'jsdoc/require-yields-description': 'error',
  },
} satisfies OxlintConfig;
