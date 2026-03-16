// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
/// <reference types="vite/client" />
/// <reference types="../vendor/integration/types.d.ts" />

interface ImportMetaEnv {
  readonly DIAGRAM_APP_BASE_URL: string;
  readonly DIAGRAM_APP_API_TOKEN: string;
  readonly USE_MOCK: string;
  readonly CHECKOUT_URL_PLUS_MONTHLY: string;
  readonly CHECKOUT_URL_PLUS_YEARLY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
