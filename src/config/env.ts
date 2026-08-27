/**
 * Centralized Application Configuration & Environment Variables
 */
export const ENV = {
  TV_APP_URL: import.meta.env.VITE_TV_APP_URL || 'http://localhost:5174/',
  PMS_LOGIN_URL: import.meta.env.VITE_PMS_LOGIN_URL || 'https://tripgzio.com/login?redirect=https://tv.tripgzio.com',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.tripgzio.com',
  COMPANY_NAME: 'Gigglezen Technologies Pvt Ltd',
  SUPPORT_EMAIL: 'support@tripgzio.com',
  SALES_EMAIL: 'sales@tripgzio.com',
  SUPPORT_PHONE: '+1 530 2311 223',
};
