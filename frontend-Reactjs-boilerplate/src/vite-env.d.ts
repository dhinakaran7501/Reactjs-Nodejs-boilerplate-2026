interface ImportMetaEnv {
  readonly VITE_COOKIE_NAME: string;
  readonly VITE_BACKEND_URL: string;
  // add more env vars here...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
