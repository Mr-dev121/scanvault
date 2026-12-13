/*
  Gallery upload helper.

  The upload form works without this file: it is still a normal file input and
  a normal submit button. This script only adds drag and drop, thumbnail
  previews, and a clearer button label when several files are chosen.
*/
(function () {
  "use strict";

  var zone = document.querySelector("[data-dropzone]");
  var input = document.querySelector("[data-dropzone-input]");

  if (!zone || !input) {
    return;
  }

  var preview = document.querySelector("[data-dropzone-preview]");
  var clearButton = document.querySelector("[data-dropzone-clear]");
  var submit = document.querySelector("[data-upload-submit]");
  var submitLabel = document.querySelector("[data-upload-label]");
  var form = document.querySelector("[data-upload-form]");

  function formatSize(bytes) {
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    }
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
  }

  function render() {
    var files = Array.prototype.slice.call(input.files || []);

    if (preview) {
      preview.innerHTML = "";
      preview.hidden = files.length === 0;
    }

    if (clearButton) {
      clearButton.hidden = files.length === 0;
    }

    if (submitLabel) {
      submitLabel.textContent =
        files.length > 1 ? "Upload " + files.length + " images" : "Upload to gallery";
    }

    if (!preview) {
      return;
    }

    files.forEach(function (file) {
      var item = document.createElement("figure");
      item.className = "thumb";

      var image = document.createElement("img");
      image.alt = "";
      image.src = URL.createObjectURL(file);
      image.addEventListener("load", function () {
        URL.revokeObjectURL(image.src);
      });

      var caption = document.createElement("figcaption");
      var name = document.createElement("strong");
      name.textContent = file.name;
      var size = document.createElement("span");
      size.textContent = formatSize(file.size);

      caption.appendChild(name);
      caption.appendChild(size);
      item.appendChild(image);
      item.appendChild(caption);
      preview.appendChild(item);
    });
  }

  input.addEventListener("change", render);

  ["dragenter", "dragover"].forEach(function (eventName) {
    zone.addEventListener(eventName, function (event) {
      event.preventDefault();
      zone.classList.add("is-dragging");
    });
  });

  ["dragleave", "dragend"].forEach(function (eventName) {
    zone.addEventListener(eventName, function () {
      zone.classList.remove("is-dragging");
    });
  });

  zone.addEventListener("drop", function (event) {
    event.preventDefault();
    zone.classList.remove("is-dragging");

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      input.files = event.dataTransfer.files;
      render();
    }
  });

  if (clearButton) {
    clearButton.addEventListener("click", function () {
      input.value = "";
      render();
    });
  }

  if (form && submit && submitLabel) {
    form.addEventListener("submit", function () {
      submit.disabled = true;
      submitLabel.textContent = "Uploading…";
    });
  }

  // Hide the empty preview and "Clear selection" on first load.
  render();
})();

/*
  Login page: show/hide password, Caps Lock hint and submit feedback.
*/
(function () {
  "use strict";

  var toggle = document.querySelector(".field-toggle");
  var password = null;

  if (toggle) {
    var targetId = toggle.getAttribute("aria-controls");
    password = targetId ? document.getElementById(targetId) : null;
  }

  if (toggle && password) {
    var showIcon = toggle.querySelector("[data-icon-show]");
    var hideIcon = toggle.querySelector("[data-icon-hide]");

    toggle.addEventListener("click", function () {
      var reveal = password.type === "password";

      password.type = reveal ? "text" : "password";
      toggle.setAttribute("aria-pressed", reveal ? "true" : "false");

      var label = reveal ? "Hide password" : "Show password";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);

      if (showIcon) {
        showIcon.hidden = reveal;
      }
      if (hideIcon) {
        hideIcon.hidden = !reveal;
      }

      password.focus();
    });
  }

  var capsHint = document.querySelector("[data-capslock-hint]");

  if (capsHint && password) {
    var updateCapsLock = function (event) {
      if (typeof event.getModifierState !== "function") {
        return;
      }
      capsHint.hidden = !event.getModifierState("CapsLock");
    };

    password.addEventListener("keydown", updateCapsLock);
    password.addEventListener("keyup", updateCapsLock);
    password.addEventListener("blur", function () {
      capsHint.hidden = true;
    });
  }

  var loginForm = document.querySelector("[data-login-form]");

  if (loginForm) {
    var submit = loginForm.querySelector("[data-login-submit]");
    var submitLabel = loginForm.querySelector("[data-login-label]");

    loginForm.addEventListener("submit", function () {
      if (!submit) {
        return;
      }

      submit.disabled = true;
      submit.classList.add("is-loading");
      submit.setAttribute("aria-busy", "true");

      if (submitLabel) {
        submitLabel.textContent = "Signing in…";
      }
    });

    // Put the button back if the browser restores this page from its cache.
    window.addEventListener("pageshow", function () {
      if (!submit) {
        return;
      }

      submit.disabled = false;
      submit.classList.remove("is-loading");
      submit.removeAttribute("aria-busy");

      if (submitLabel) {
        submitLabel.textContent = "Sign in";
      }
    });
  }
})();

/*
  Contact table: clicking anywhere on a message row opens its details.
  Links, buttons, form controls and text selections keep their normal behaviour.
*/
(function () {
  "use strict";

  var rows = document.querySelectorAll("tr[data-href]");

  Array.prototype.forEach.call(rows, function (row) {
    row.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0) {
        return;
      }

      var target = event.target;

      if (!(target instanceof Element) || target.closest("a, button, input, select, textarea, label, form")) {
        return;
      }

      var selection = window.getSelection ? String(window.getSelection()) : "";

      if (selection !== "") {
        return;
      }

      window.location.href = row.getAttribute("data-href");
    });
  });
})();
