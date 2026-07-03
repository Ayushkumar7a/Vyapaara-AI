export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

export const isRecaptchaEnabled = () => {
  const key = RECAPTCHA_SITE_KEY;
  return key && key !== "" && key !== "YOUR_RECAPTCHA_SITE_KEY";
};
