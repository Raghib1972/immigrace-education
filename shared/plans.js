// SINGLE SOURCE OF TRUTH for course prices (INR). Used by the website AND the payment API,
// so a visitor can never change the amount they pay. Add a plan id => price to turn on
// online payment for it. Plans not listed here show "Contact us for fees" and take enquiries.
// Plan ids are in src/data/prepData.js (e.g. "ielts-live", "pte-mock", "german-a1a2").
export const PRICES = {
  // "ielts-live": 15000,
};
