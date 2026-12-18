// Small pieces of logic live here so Node.js can test them without a browser.

export const APP_VERSION = "1.0.0";

export function getGreeting(name) {
  if (!name || !name.trim()) {
    return "Hello, DevOps!";
  }
  return "Hello, " + name.trim() + "! Welcome to DevOps.";
}
