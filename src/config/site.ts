export const SITE_NAME = 'Memath';
export const SITE_URL = 'https://memath.app';
export const SUPPORT_EMAIL = 'support@memath.app';
export const PUBLISHER = 'Memath';
export const WEB3FORMS_PLACEHOLDER = 'YOUR_WEB3FORMS_KEY';
/** Public by design: it ships in the HTML. PUBLIC_WEB3FORMS_KEY overrides it (tests). */
export const WEB3FORMS_KEY: string =
  import.meta.env.PUBLIC_WEB3FORMS_KEY || '709cf759-169c-481c-b80d-1ff759b5d6d6';
export const SHOW_PRICING = false;
