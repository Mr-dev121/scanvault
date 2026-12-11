/*
  ==========================================================================
  THE ONLY PLACE THAT TALKS TO PHP
  ==========================================================================

  The React site is a normal website. The data lives in database and is read
  through PHP API endpoints:

      GET  /api/v1/gallery    - Public gallery images
      GET  /api/v1/site       - Site settings (name, tagline, contact info)
      POST /api/v1/contact    - Save a message from the contact form
      GET  /uploads/{filename} - Serve local media files

  Each PHP file answers with JSON. `fetch` sends the request and returns parsed JSON.

  Keeping every request in this one file means you only change the backend
  address here, and the pages stay independent of it.

  Configure via VITE_API_BASE_URL environment variable:
  - Local: http://127.0.0.1:8000/api/v1 (or /scanvault/backend/api for XAMPP)
  ========================================================================== */

// Override in frontend/.env for a separately hosted PHP API:
//   VITE_API_BASE_URL=https://api.example.com/api/v1
export const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api/v1";

/**
 * Send one request to PHP and return the parsed JSON.
 * Throws an Error when the server answers with an error status.
 */
async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}/${path}`, {
    credentials: "include",
    ...options,
  });
  const text = await response.text();

  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // PHP printed a warning or an HTML error page instead of JSON.
    throw new Error("The server sent an unexpected answer. Is the backend running?");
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
  const data = await request("gallery");

  if (!Array.isArray(data?.images)) {
    throw new Error("The gallery did not return a list of images.");
  }

  return data.images;
}

/** Site settings (name, tagline, contact info). Returns an object. */
export async function getSiteSettings() {
  const data = await request("site");

  return data?.settings && typeof data.settings === "object" ? data.settings : null;
}

/**
 * Save a contact message.
 * On a validation error the thrown Error has `fieldErrors`, for example
 * { email: "Enter a valid email address." }.
 */
export function sendContactMessage(form) {
  return request("contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(form),
  });
}

/**
 * Get the public URL for a centrally stored media file.
 */
export function getImageUrl(filename) {
  return `/uploads/${encodeURIComponent(filename)}`;
}