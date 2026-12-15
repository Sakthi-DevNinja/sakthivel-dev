// Vite: `import source from './file.tsx?raw'` gives the file's text.
declare module '*?raw' {
  const source: string;
  export default source;
}
