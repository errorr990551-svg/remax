import { unlockContactDetails } from "../data/contactDetails.js";

// Tiny fetch-based client (replaces axios, which added ~35 KB to every page's JS).
// Keeps the axios shape the forms rely on: resolves { data, status }, and on non-2xx
// rejects with an Error carrying err.response = { data, status }.
const baseURL = import.meta.env.VITE_API_URL || "https://remax.errorr990551.workers.dev/api";

// Second way to the same server, on our own domain (public/enquiry.php): some company firewalls block workers.dev
const RELAY = "/enquiry.php";

const request = async (method, url, body, { timeout = 20000 } = {}) => {
  const res = await fetch(url === RELAY ? RELAY : `${baseURL}${url}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    // On a weak phone network a request can hang for minutes. Give up in time, so the form can say so.
    signal: AbortSignal.timeout?.(timeout),
  });

  const text = await res.text();
  let data = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // non-JSON response body: keep it as text
  }

  if (!res.ok) {
    const err = new Error(`Request failed with status code ${res.status}`);
    err.response = { data, status: res.status };
    throw err;
  }
  // Any successful quote / contact form submission unlocks the gated contact details
  if (method === "POST" && (url === "/contact" || url === RELAY)) unlockContactDetails();
  return { data, status: res.status };
};

const api = {
  get: (url) => request("GET", url),
  post: (url, body, options) => request("POST", url, body, options),
  relayContact: (body, options) => request("POST", RELAY, body, options),
};

export default api;
