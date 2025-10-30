// module.exports = {
//   root: true,
//   extends: ['@react-native'],
//   rules: {
//     'react/react-in-jsx-scope': 'off',
//   },
// };
module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'airbnb',
    'plugin:react-native/all',
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 14,
    sourceType: 'module',
  },
  plugins: ['react', 'react-native', 'react-hooks'],
  rules: {
    // Tắt một số cảnh báo thường gặp
    'react/jsx-filename-extension': [
      1,
      {extensions: ['.js', '.jsx', '.ts', '.tsx']},
    ],
    'react/react-in-jsx-scope': 'off', // React 17+ không cần import React
    'react/prop-types': 'off',
    'no-unused-vars': ['warn', {argsIgnorePattern: '^_'}],
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
