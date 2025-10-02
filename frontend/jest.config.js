const nextJest = require('next/jest')

const createJestConfig = nextJest({ dir: './' })

const customJestConfig = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleDirectories: ['node_modules', '<rootDir>/'],
  testMatch: ['<rootDir>/**/__tests__/**/*.[jt]s?(x)'],
}

module.exports = createJestConfig(customJestConfig)
