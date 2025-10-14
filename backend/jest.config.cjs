module.exports = {
  testEnvironment: 'node',
  clearMocks: true,
  coverageDirectory: 'coverage',
  testMatch: ['**/tests/**/*.test.js', '**/tests/**/*.spec.js'],
  setupFilesAfterEnv: ['./tests/test-hook.cjs'],
  transform: {
    "^.+\\.js$": "babel-jest"
  }
};