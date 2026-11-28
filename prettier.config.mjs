const config = {
  semi: true,
  singleQuote: true,
  tabWidth: 4,
  trailingComma: 'es5',
  plugins: ['prettier-plugin-tailwindcss'],
  overrides: [
    {
      files: ['*.json', '*.yml', '*.yaml', '*.md', '*.mjs'],
      options: {
        tabWidth: 2,
      },
    },
  ],
};

export default config;
