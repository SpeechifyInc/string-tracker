module.exports = {
  preset: "ts-jest",
  // Resolve the emitted .js specifiers against the TypeScript sources in Jest.
  moduleNameMapper: { "^(\\.{1,2}/.*)\\.js$": "$1" },
  testEnvironment: "node",
};
