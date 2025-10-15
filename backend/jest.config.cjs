// jestconfig.cjs
module.exports = {
  testEnvironment: 'node',
  clearMocks: true,
  coverageDirectory: 'coverage',
  testMatch: ['**/tests/**/placeholder.test.js'],
  setupFilesAfterEnv: ['./tests/test-hook.cjs'],
  transform: {
    "^.+\\.js$": "babel-jest"
  },
  setupFiles: ["<rootDir>/jest.setup.js"],
};
//'**/tests/**/*.test.js', '**/tests/**/*.spec.js'