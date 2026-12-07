export type ProductStatus = 'sunsetting' | 'retired';

const raw = import.meta.env.PUBLIC_PRODUCT_STATUS;

export const PRODUCT_STATUS: ProductStatus = raw === 'retired' ? 'retired' : 'sunsetting';
export const IS_RETIRED = PRODUCT_STATUS === 'retired';
export const RETROSPECTIVE_PATH = '/about-this-project';
export const PRODUCT_DATES = 'Aug 2025 – Dec 2026';
export const SHUTDOWN_DATE = 'Dec 31, 2026';

// Existing users can still sign in to export until shutdown. Hidden once retired (the app domain redirects away).
export const APP_LOGIN_URL: string | null = IS_RETIRED ? null : 'https://app.aidiagrammaker.com/login';
