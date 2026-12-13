/*
  ==========================================================================
  THE ONLY PLACE THAT TALKS TO PHP
  ==========================================================================

  The React site is a normal website. The data lives in MySQL and is read
  through three small PHP files inside the `backend` folder:

      images.php   GET   the gallery photos
      site.php     GET   site name, intro and contact details
      contact.php  POST  save a message from the contact form

  Each PHP file answers with JSON, which is just text that looks like
  JavaScript. `fetch` sends the request and `JSON.parse` turns the answer
  into a normal object.

  Keeping every request in this one file means you only change the backend
  address here, and the pages stay independent of it.

  The path is absolute ("/scanvault/backend/..."). Vite forwards every request
  that starts with /scanvault/backend/ to Apache, so the site runs on
  http://localhost:5173 and PHP runs on http://localhost/scanvault/backend/.
  ========================================================================== */

export const API_BASE = "/scanvault/backend";

/**
 * Send one request to PHP and return the parsed JSON.
 * Throws an Error when the server answers with an error status.
 */
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}/${path}`, options);
  const text = await response.text();

  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // PHP printed a warning or an HTML error page instead of JSON.
    throw new Error("The server sent an unexpected answer. Is XAMPP running?");
  }

  if (!response.ok) {
    const error = new Error(data?.error || `The request failed (HTTP ${response.status}).`);
    error.fieldErrors = data?.errors || {};
    throw error;
  }

  return data;
}

/** Gallery photos, newest first. Returns an array. */
export async function getGalleryImages() {
  const data = await request("images.php");

  if (!Array.isArray(data?.images)) {
    throw new Error("The gallery did not return a list of images.");
  }

  return data.images;
}

/** Site texts and contact details. Returns an object. */
export async function getSiteSettings() {
  const data = await request("site.php", { headers: { Accept: "application/json" } });

  return data?.settings && typeof data.settings === "object" ? data.settings : null;
}

/**
 * Save a contact message.
 * On a validation error the thrown Error has `fieldErrors`, for example
 * { email: "Enter a valid email address." }.
 */
export function sendContactMessage(form) {
  return request("contact.php", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(form),
  });
}
