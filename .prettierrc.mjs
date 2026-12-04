export default {
  printWidth: 100,
  semi: true,
  singleQuote: true,
  tabWidth: 2,
  useTabs: false,
  plugins: ['prettier-plugin-astro', 'prettier-plugin-css-order', 'prettier-plugin-tailwindcss'],
  overrides: [{ files: '*.astro', options: { parser: 'astro' } }],
  cssDeclarationSorterOrder: 'smacss',
  cssDeclarationSorterKeepOverrides: true,
};
