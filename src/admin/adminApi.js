/*
  ==========================================================================
  THE ONLY PLACE THE ADMIN CONSOLE TALKS TO PHP
  ==========================================================================

  Every dashboard action is a JSON request to /api/v1/admin/*. 
  The React app and the PHP API share the same origin and login cookie.

  Mutating requests send the CSRF token in an X-CSRF-Token header.
  The token lives only in memory, never in localStorage.
  ========================================================================== */

// Override in frontend/.env when the PHP API lives on another domain:
//   VITE_ADMIN_API_BASE_URL=https://api.example.com/api/v1/admin
import { API_BASE } from "../services/api.js";

const API_URL = import.meta.env.VITE_ADMIN_API_BASE_URL || `${API_BASE}/admin`;

let csrfToken = "";
let unauthorizedHandler = null;

export function setAdminCsrfToken(token) {
  csrfToken = typeof token === "string" ? token : "";
}

/** Called when PHP answers 401 for a signed-in request (session expired). */
export function onAdminUnauthorized(handler) {
  unauthorizedHandler = handler;

  return () => {
    if (unauthorizedHandler === handler) unauthorizedHandler = null;
  };
}

async function request(action, { method = "GET", body, query = "" } = {}) {
  const headers = { Accept: "application/json" };
  if (method !== "GET") headers["X-CSRF-Token"] = csrfToken;

  const options = {
    method,
    credentials: "include",
    headers,
  };

  if (body instanceof FormData) {
    options.body = body;
  } else if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const response = await fetch(
    `${API_URL}?action=${encodeURIComponent(action)}${query}`,
    options,
  );
  const text = await response.text();

  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    throw new Error(
      "The server sent an unexpected answer. Is the backend running?",
    );
  }

  if (!response.ok) {
    if (response.status === 401 && data?.code === "unauthorized") {
      unauthorizedHandler?.();
    }

    const error = new Error(data?.error || `The request failed (HTTP ${response.status}).`);
    error.status = response.status;
    error.code = data?.code;
    error.fieldErrors = data?.errors || {};
    throw error;
  }

  return data;
}

function normalizeUser(user) {
  if (!user || typeof user !== "object") return null;

  return {
    ...user,
    displayName: user.display_name ?? user.displayName ?? "",
    mustChangePassword: Boolean(user.must_change_password ?? user.mustChangePassword),
  };
}

function normalizeImage(image) {
  return {
    ...image,
    name: image.original_name || image.name || "",
    title: image.title || "",
    altText: image.alt_text || image.altText || "",
    src: image.image_url || image.url || "",
    url: image.url || "",
    mimeType: image.mime_type || image.mimeType || "",
    fileSize: Number(image.file_size ?? image.fileSize) || 0,
    category: image.category || "other",
    sortOrder: Number(image.sort_order ?? image.sortOrder) || 0,
    isVisible: Number(image.is_visible ?? image.isVisible) === 1,
  };
}

function normalizeMessage(message) {
  return {
    ...message,
    isRead: Number(message.is_read ?? message.isRead) === 1,
    createdAt: message.created_at || message.createdAt || "",
    ipAddress: message.ip_address || message.ipAddress || "",
    phone: message.phone || "",
  };
}

export const adminApi = {
  /* session --------------------------------------------------------- */
  async getSession() {
    const data = await request("session");
    return { ...data, user: normalizeUser(data.user) };
  },
  async login(username, password) {
    const data = await request("login", {
      method: "POST",
      body: { username, password },
    });
    return { ...data, user: normalizeUser(data.user) };
  },
  logout: () => request("logout", { method: "POST", body: {} }),

  /* setup ------------------------------------------------------------ */
  getInstallStatus: () => request("install"),
  runInstall: () => request("install", { method: "POST", body: {} }),

  /* dashboard -------------------------------------------------------- */
  async getDashboard() {
    const data = await request("dashboard");
    return {
      ...data,
      recentMessages: (data.messages || []).map(normalizeMessage),
      recentImages: (data.images || []).map(normalizeImage),
    };
  },

  /* gallery ---------------------------------------------------------- */
  async getGallery() {
    const data = await request("images");
    const images = (data.images || []).map(normalizeImage);
    // Same order as the public gallery: Admin panel, Manager panel, Mobile app.
    const categories = [
      { key: "admin", label: "Admin panel", description: "Screens from the ScanVault admin panel." },
      { key: "manager", label: "Manager panel", description: "Screens from the ScanVault manager panel." },
      { key: "mobile", label: "Mobile app", description: "Screens from the ScanVault mobile app." },
      { key: "other", label: "Other images", description: "Other media shared by the team." },
    ];
    return {
      ...data,
      images,
      categories,
      summary: {
        total: images.length,
        visible: images.filter((image) => image.isVisible).length,
      },
    };
  },
  async uploadImages(formData) {
    const upload = new FormData();
    formData.forEach((value, key) => {
      upload.append(key === "media[]" ? "images[]" : key, value);
    });
    const data = await request("upload", { method: "POST", body: upload });
    const errors = data.warning ? [data.warning] : [];
    return {
      ...data,
      errors,
      message: `${data.saved || 0} media item${data.saved === 1 ? "" : "s"} uploaded.`,
    };
  },
  async addImageUrl(payload) {
    const data = await request("add_url", {
      method: "POST",
      body: {
        url: payload.url,
        title: payload.title,
        alt_text: payload.altText,
        category: payload.category,
      },
    });
    return { ...data, message: "Image URL added to the gallery." };
  },
  async updateImage(payload) {
    const data = await request("update_image", {
      method: "POST",
      body: {
        id: payload.id,
        title: payload.title,
        alt_text: payload.altText,
        url: payload.url,
        category: payload.category,
        sort_order: payload.sortOrder,
        is_visible: payload.isVisible,
      },
    });
    return { ...data, message: "Image details saved." };
  },
  async deleteImage(id) {
    const data = await request("delete_image", {
      method: "POST",
      body: { id },
    });
    return { ...data, message: "Image deleted from the gallery." };
  },

  /* contact inbox ---------------------------------------------------- */
  async getMessages({ filter = "all", view = 0 } = {}) {
    const query = filter === "unread" ? "&filter=unread" : "";
    // Opening a message marks it as read server-side, so fetch the detail
    // first and load the list once afterwards with the fresh unread count.
    let selected = null;
    if (view) {
      const detail = await request("message", {
        query: `&id=${encodeURIComponent(view)}`,
      });
      selected = normalizeMessage(detail.message);
    }
    const data = await request("messages", { query });
    return {
      ...data,
      messages: (data.messages || []).map(normalizeMessage),
      selected,
    };
  },
  async messageAction(action, id) {
    const data = await request("message_action", {
      method: "POST",
      body: { message_action: action, id },
    });
    return { ...data, message: action === "delete" ? "Message deleted." : "Contact inbox updated." };
  },
  async markAllMessagesRead() {
    const data = await request("message_action", {
      method: "POST",
      body: { message_action: "mark_all_read" },
    });
    return { ...data, message: "All messages marked as read." };
  },

  /* account ---------------------------------------------------------- */
  async getAccount() {
    const data = await request("account");
    const account = data.account || {};
    return {
      ...data,
      account: {
        ...account,
        displayName: account.display_name || "",
        mustChangePassword: Number(account.must_change_password) === 1,
        lastLoginAt: account.last_login_at || "",
        createdAt: account.created_at || "",
      },
    };
  },
  async saveProfile(displayName) {
    const data = await request("save_profile", {
      method: "POST",
      body: { display_name: displayName },
    });
    const session = await request("session");
    return { ...data, message: "Profile updated.", user: normalizeUser(session.user) };
  },
  async changePassword({ currentPassword, newPassword, confirmPassword }) {
    const data = await request("change_password", {
      method: "POST",
      body: {
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      },
    });
    const session = await request("session");
    return { ...data, message: "Password changed.", user: normalizeUser(session.user) };
  },
};