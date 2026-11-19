/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree endpoint for the contact form's email copy. Empty = WhatsApp only. */
  readonly VITE_FORMSPREE_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
