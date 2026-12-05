// Address of the backend. Set VITE_API_URL when building for production
// (e.g. on Vercel); locally it falls back to the backend on port 3000.
export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const PASSWORD_KEY = "adminPassword";

export const getPassword = () => localStorage.getItem(PASSWORD_KEY);
export const savePassword = (password) =>
  localStorage.setItem(PASSWORD_KEY, password);
export const clearPassword = () => localStorage.removeItem(PASSWORD_KEY);

// Headers for requests that change posts (create, edit, delete).
export const adminHeaders = (extra = {}) => ({
  ...extra,
  Authorization: `Bearer ${getPassword() ?? ""}`,
});
