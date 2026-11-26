/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  testMatch: [
    "<rootDir>/packages/**/*.test.ts",
    "<rootDir>/packages/**/*.test.tsx",
    "<rootDir>/apps/demo/src/**/*.test.ts",
  ],
  moduleNameMapper: {
    "^@rn-voice/types$": "<rootDir>/packages/voice-types/src/index.ts",
    "^@rn-voice/core$": "<rootDir>/packages/voice-core/src/index.ts",
    "^@rn-voice/native$": "<rootDir>/packages/voice-native/src/index.ts",
    "^@rn-voice/react-native$": "<rootDir>/packages/voice-react-native/src/index.ts",
  },
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: "<rootDir>/tsconfig.jest.json",
      },
    ],
  },
};
