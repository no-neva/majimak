// GitHub repository & release URLs:
const SITE_CONFIG = {
  repoUrl: "https://github.com/no-neva/majimak",
  releaseUrl: "https://github.com/no-neva/majimak/releases/latest",
  apkReady: true,
};

const isPlaceholder = SITE_CONFIG.repoUrl.includes("YOUR_USERNAME");

// Wire repo & release buttons
document.querySelectorAll("[data-repo-link]").forEach((el) => {
  if (!isPlaceholder) {
    el.setAttribute("href", SITE_CONFIG.repoUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  } else {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Set your GitHub repo URL in app.js when ready.");
    });
  }
});

document.querySelectorAll("[data-release-link]").forEach((el) => {
  if (SITE_CONFIG.apkReady && !isPlaceholder) {
    el.setAttribute("href", SITE_CONFIG.releaseUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  } else {
    el.setAttribute("aria-disabled", "true");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("APK upload on hold — next signed build coming soon!");
    });
  }
});

if (!SITE_CONFIG.apkReady || isPlaceholder) {
  const hint = document.getElementById("configHint");
  if (hint) hint.hidden = false;
}

// Theme toggle (persisted)
const root = document.documentElement;
const metaTheme = document.getElementById("theme-color-meta");
const storedTheme = localStorage.getItem("majimak-theme");
if (storedTheme === "light" || storedTheme === "dark") {
  root.dataset.theme = storedTheme;
}
syncThemeColor();

document.getElementById("themeToggle")?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("majimak-theme", next);
  syncThemeColor();
});

function syncThemeColor() {
  if (metaTheme) {
    metaTheme.setAttribute("content", root.dataset.theme === "light" ? "#fff5f9" : "#0f0710");
  }
}

// Copy buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy") || "";
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
    } catch {
      showToast("Copy failed — select manually");
    }
  });
});

// Screenshot lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

document.querySelectorAll(".shot-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = btn.getAttribute("data-full") || "";
    lightboxImg.alt = btn.getAttribute("data-caption") || "MAJIMAK screenshot";
    lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
    lightbox.hidden = false;
  });
});

function closeLightbox() {
  if (lightbox) lightbox.hidden = true;
}

document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Toast helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
