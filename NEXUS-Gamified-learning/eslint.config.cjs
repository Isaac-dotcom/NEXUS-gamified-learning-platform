module.exports = [
  {
    files: ["js/**/*.js", "*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        localStorage: "readonly",
        sessionStorage: "readonly",
        firebase: "readonly",
        auth: "readonly",
        db: "readonly",
        AuthSync: "readonly",
        lucide: "readonly",
        confetti: "readonly",
        HCApp: "readonly"
      }
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }]
    }
  }
];
