// Connects the logic in utils.js to the web page.
import { APP_VERSION, getGreeting } from "./utils.js";

const form = document.querySelector("#greet-form");
const input = document.querySelector("#name");
const error = document.querySelector("#error");
const greeting = document.querySelector("#greeting");

document.querySelector("#version").textContent = "v" + APP_VERSION;

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on the same page

  // Form validation: the name cannot be empty or only spaces
  if (!input.value.trim()) {
    error.textContent = "Please type your name first.";
    greeting.textContent = "";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }

  error.textContent = "";
  input.removeAttribute("aria-invalid");
  greeting.textContent = getGreeting(input.value);
});
