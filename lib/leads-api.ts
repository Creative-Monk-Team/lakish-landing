// Leads backend (Google Cloud VM). Website form submissions and captcha challenges go here.
// Override with NEXT_PUBLIC_LEADS_API_URL on Vercel if the backend moves to another domain.
export const LEADS_API_URL = (
  process.env.NEXT_PUBLIC_LEADS_API_URL?.trim() || 'https://lakish.34-172-180-194.sslip.io'
).replace(/\/+$/, '');

export const LEADS_SUBMIT_URL = `${LEADS_API_URL}/api/leads`;
export const CAPTCHA_CHALLENGE_URL = `${LEADS_API_URL}/api/captcha`;
