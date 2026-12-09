declare module 'wordlist-english' {
  const wordlistEnglish: Record<string, string[]>;
  export default wordlistEnglish;
}

declare module 'wordnet-db' {
  const wordnetDb: {
    path: string;
  };
  export default wordnetDb;
}
