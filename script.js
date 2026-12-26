(() => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 6);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const setNavOpen = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "关闭" : "菜单";
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      setNavOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setNavOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setNavOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) setNavOpen(false);
    });
  }

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const androidLinks = document.querySelectorAll("[data-android-download]");
  if (!androidLinks.length) return;

  const androidStatus = document.querySelector("[data-android-status]");
  const androidRetry = document.querySelector("[data-android-retry]");
  // This same-origin snapshot is refreshed from the CloudBase latest.json by
  // refresh_android_manifest.py. It keeps the page working without CORS and
  // deliberately carries no release notes.
  const ANDROID_SNAPSHOT_URL = "android-latest.json";
  let latestVersionCode = 0;
  let loading = false;

  const cacheBusted = (url) => {
    const separator = url.indexOf("?") === -1 ? "?" : "&";
    return url + separator + "_=" + Date.now();
  };

  const isValidManifest = (manifest) => {
    if (!manifest || manifest.schema !== 1) return false;
    if (!Number.isInteger(manifest.versionCode) || manifest.versionCode <= 0) return false;
    if (typeof manifest.versionName !== "string" || !manifest.versionName.trim()) return false;
    if (typeof manifest.apkUrl !== "string") return false;
    try {
      const apkUrl = new URL(manifest.apkUrl);
      if (apkUrl.protocol !== "https:" || !apkUrl.pathname.toLowerCase().endsWith(".apk")) return false;
    } catch (error) {
      return false;
    }
    return true;
  };

  const formatSize = (bytes) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
  };

  const showAndroidManifest = (manifest) => {
    if (manifest.versionCode < latestVersionCode) return;
    latestVersionCode = manifest.versionCode;
    androidLinks.forEach((link) => {
      link.href = manifest.apkUrl;
      link.setAttribute("download", "");
      link.removeAttribute("aria-disabled");
    });
    if (androidStatus) {
      const size = formatSize(manifest.sizeBytes);
      androidStatus.textContent =
        "最新版本 " + manifest.versionName.trim() + (size ? " · " + size : "");
    }
    if (androidRetry) androidRetry.hidden = true;
  };

  const showAndroidError = () => {
    if (androidStatus) androidStatus.textContent = "暂时无法获取 Android 最新版本。";
    if (androidRetry) androidRetry.hidden = false;
    if (!latestVersionCode) {
      // Keep the buttons as ordinary links to the download section, where the
      // retry control is visible, instead of leaving them looking disabled.
      androidLinks.forEach((link) => link.removeAttribute("aria-disabled"));
    }
  };

  const loadAndroidManifest = () => {
    if (loading) return;
    loading = true;
    if (androidRetry) androidRetry.hidden = true;
    if (!latestVersionCode) {
      androidLinks.forEach((link) => link.setAttribute("aria-disabled", "true"));
      if (androidStatus) androidStatus.textContent = "正在获取最新版本…";
    }

    fetch(cacheBusted(ANDROID_SNAPSHOT_URL), {
      cache: "no-store",
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then((manifest) => {
        if (!isValidManifest(manifest)) throw new Error("Invalid Android manifest");
        showAndroidManifest(manifest);
      })
      .catch(showAndroidError)
      .then(() => {
        loading = false;
      });
  };

  if (androidRetry) {
    androidRetry.addEventListener("click", loadAndroidManifest);
  }

  if ("fetch" in window) {
    loadAndroidManifest();
  } else {
    showAndroidError();
  }
})();
