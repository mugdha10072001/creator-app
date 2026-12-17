export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isPhone = (v) => /^\d{10}$/.test(v.replace(/\s/g, ""));
export const isStrongPassword = (v) =>
  v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v);

// Mock rule: emails starting with "new" are new accounts. Replace with an API call.
export const accountExists = (email) => !email.toLowerCase().startsWith("new");

// ---- Mock backend values for the error states (replace with real API calls) ----
export const MOCK_PASSWORD = "Test@1234"; // the only password that logs in
export const MOCK_OTP = "123456"; // the only code that verifies
export const TAKEN_USERNAMES = ["aanya", "admin", "creator", "test"];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB