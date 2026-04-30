module.exports = {
  root: true,
  settings: {
    react: {
      version: '16.14.0',
    },
  },
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'react', 'jest'],
  env: {
    'jest/globals': true,
  },
  globals: {
    JSX: false,
    RequestInit: false,
    HeadersInit: false,
  },
  extends: ['plugin:react/recommended', 'plugin:jest/recommended', 'prettier'],
  rules: {
    curly: ['error', 'multi-line'],
    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error',
    'no-use-before-define': 'off',
    '@typescript-eslint/no-use-before-define': 'off',
    'react/jsx-uses-react': 'off',
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'react/display-name': 'warn',
    'react/no-unescaped-entities': 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': 'warn',
    'no-restricted-imports': [
      'warn',
      {
        name: '@missionlane/react-shared-ui-library',
        message:
          'This dependency is deprecated. Please avoid using in any new code. You may be able to accomplish what you need with a compass-ui component: https://github.com/missionlane/compass-ui',
      },
    ],
  },
};
