// =========================================================
// Swanky Customisation — site scripts
// Handles: mobile navigation toggle, form validation,
// reference-image file preview on the enquiry form, and
// dynamic footer year.
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

  // ---- Mobile navigation toggle ----
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // ---- Dynamic footer year ----
  document.querySelectorAll(".current-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- Reference image preview on the enquiry form ----
  var fileInput = document.getElementById("reference-image");
  var filePreview = document.getElementById("file-preview");

  if (fileInput && filePreview) {
    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files.length > 0) {
        var names = Array.from(fileInput.files).map(function (f) { return f.name; });
        filePreview.textContent = "Selected: " + names.join(", ");
      } else {
        filePreview.textContent = "";
      }
    });
  }

  // ---- Generic client-side form validation ----
  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // No back end in this project — submission is simulated

      var isValid = true;

      form.querySelectorAll("[required]").forEach(function (field) {
        clearFieldError(field);

        if (field.type !== "file" && !field.value.trim()) {
          isValid = false;
          showFieldError(field, "This field is required.");
        } else if (field.type === "email" && !isValidEmail(field.value)) {
          isValid = false;
          showFieldError(field, "Please enter a valid email address.");
        } else if (field.type === "tel" && !isValidPhone(field.value)) {
          isValid = false;
          showFieldError(field, "Please enter a valid phone number.");
        } else if (field.type === "number" && Number(field.value) < 1) {
          isValid = false;
          showFieldError(field, "Quantity must be at least 1.");
        }
      });

      var successEl = form.querySelector(".form-success");
      var errorEl = form.querySelector(".form-error");

      if (isValid) {
        if (successEl) successEl.style.display = "block";
        if (errorEl) errorEl.style.display = "none";
        form.reset();
        if (filePreview) filePreview.textContent = "";
      } else {
        if (errorEl) errorEl.style.display = "block";
        if (successEl) successEl.style.display = "none";
      }
    });
  });

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    return /^[0-9+\-\s()]{7,}$/.test(value);
  }

  function showFieldError(field, message) {
    var small = document.createElement("small");
    small.className = "field-error";
    small.style.color = "#ff3e80";
    small.style.display = "block";
    small.textContent = message;
    field.setAttribute("aria-invalid", "true");
    field.after(small);
  }

  function clearFieldError(field) {
    field.removeAttribute("aria-invalid");
    var next = field.nextElementSibling;
    if (next && next.classList.contains("field-error")) {
      next.remove();
    }
  }
});
