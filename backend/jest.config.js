"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    rootDir: '.',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'json'],
    testRegex: '.*\\.spec\\.ts$',
    transform: {
        '^.+\\.(t|j)s$': ['ts-jest', {
                tsconfig: 'tsconfig.json',
                diagnostics: false
            }],
    },
};
exports.default = config;
//# sourceMappingURL=jest.config.js.map