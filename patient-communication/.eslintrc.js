module.exports = {
  root: true,
  extends: [
    "next/core-web-vitals",
    // add any other shared configs you use…
  ],
  plugins: ["unused-imports"],
  rules: {
    // turn off the built-in check so it doesn’t conflict
    // "no-unused-vars": "off",

    // **remove** all unused imports
    "react-hooks/exhaustive-deps": 0,
    "unused-imports/no-unused-imports": "error"

    // (optional) warn on other unused vars, but ignore those starting with “_”
    // "unused-imports/no-unused-vars": [
    //   "warn",
    //   {
    //     vars: "all",
    //     varsIgnorePattern: "^_",
    //     args: "after-used",
    //     argsIgnorePattern: "^_"
    //   }
    // ]
  }
};