// jestconfig.cjs
module.exports = {
  testEnvironment: 'node',
  clearMocks: true,
  coverageDirectory: 'coverage',
  testMatch: ['**/tests/**/*.test.js', '**/tests/**/*.spec.js'],
  setupFilesAfterEnv: ['./tests/test-hook.cjs'],
  transform: {
    "^.+\\.js$": "babel-jest"
  },
  setupFiles: ["<rootDir>/jest.setup.js"],
  moduleFileExtensions: ['js', 'json','cjs'],
  transformIgnorePatterns: [
    'node_modules/(?!module-to-transform)'
  ]
};
//'**/tests/**/*.test.js', '**/tests/**/*.spec.js'