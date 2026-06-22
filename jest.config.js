// jest.config.js
const { createDefaultPreset } = require('ts-jest');

/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',

  // Load setup file before all tests
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.ts'],

  // Transform configuration using ts-jest
  transform: {
    ...createDefaultPreset().transform,
  },

  // Where to find test files
  testMatch: [
    '<rootDir>/tests/**/*.test.ts',
    '<rootDir>/tests/**/*.spec.ts',
    '<rootDir>/src/**/*.test.ts',
    '<rootDir>/src/**/*.spec.ts',
  ],

  // Other useful options
  clearMocks: true,
  moduleFileExtensions: ['js', 'json', 'ts'],
  collectCoverage: false,           // Set to true when you want coverage
  coverageDirectory: 'coverage',
  coveragePathIgnorePatterns: ['/node_modules/', '/tests/'],

  // Optional: Increase timeout for DB operations
  testTimeout: 30000,
};