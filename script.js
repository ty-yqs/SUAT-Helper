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

  const featureRoot = document.querySelector("[data-feature-tabs]");
  if (featureRoot) {
    const tabs = Array.from(featureRoot.querySelectorAll('[role="tab"]'));
    const panels = Array.from(featureRoot.querySelectorAll('[role="tabpanel"]'));

    const activateTab = (tab, moveFocus) => {
      const targetId = tab.getAttribute("aria-controls");

      tabs.forEach((item) => {
        const isSelected = item === tab;
        item.setAttribute("aria-selected", String(isSelected));
        item.tabIndex = isSelected ? 0 : -1;
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });

      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));

      tab.addEventListener("keydown", (event) => {
        let nextIndex = index;

        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      });
    });

    const initialTab =
      tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0];
    if (initialTab) activateTab(initialTab, false);
  }

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const appStoreLinks = document.querySelectorAll("[data-app-store-download]");
  const appStoreDialog = document.querySelector("[data-appstore-fallback]");
  if (
    appStoreLinks.length &&
    appStoreDialog &&
    typeof appStoreDialog.showModal === "function"
  ) {
    const HOMEPAGE_URL = "https://suathelper.yanqs.me/";
    const copyButton = appStoreDialog.querySelector("[data-copy-homepage]");
    const copyStatus = appStoreDialog.querySelector("[data-copy-status]");
    const setCopyButtonLabel = (text) => {
      if (!copyButton) return;
      const label = copyButton.querySelector("span");
      if (label) label.textContent = text;
      else copyButton.textContent = text;
    };
    let copyResetTimer = 0;

    const openAppStoreFallback = () => {
      if (appStoreDialog.open) return;
      appStoreDialog.showModal();
      document.body.classList.add("dialog-open");
    };

    const closeAppStoreFallback = () => {
      if (appStoreDialog.open) appStoreDialog.close();
    };

    appStoreLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        // The link still opens the App Store normally. Show the fallback too,
        // because in-app browsers may block the jump.
        openAppStoreFallback();
      });
    });

    appStoreDialog.querySelectorAll("[data-appstore-close]").forEach((button) => {
      button.addEventListener("click", closeAppStoreFallback);
    });

    appStoreDialog.addEventListener("click", (event) => {
      if (event.target === appStoreDialog) closeAppStoreFallback();
    });

    appStoreDialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      window.clearTimeout(copyResetTimer);
      setCopyButtonLabel("复制主页链接");
      if (copyStatus) copyStatus.textContent = "";
    });

    const fallbackCopy = () =>
      new Promise((resolve, reject) => {
        const field = document.createElement("textarea");
        field.value = HOMEPAGE_URL;
        field.setAttribute("readonly", "");
        field.setAttribute("aria-hidden", "true");
        field.style.position = "fixed";
        field.style.top = "0";
        field.style.left = "-9999px";
        field.style.opacity = "0";
        appStoreDialog.appendChild(field);
        field.focus();
        field.select();
        field.setSelectionRange(0, field.value.length);
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (error) {
          copied = false;
        }
        field.remove();
        if (copyButton) copyButton.focus({ preventScroll: true });
        if (copied) resolve();
        else reject(new Error("Copy failed"));
      });

    const copyHomepageLink = () => {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(HOMEPAGE_URL).catch(fallbackCopy);
      }
      return fallbackCopy();
    };

    if (copyButton) {
      copyButton.addEventListener("click", () => {
        copyHomepageLink()
          .then(() => {
            window.clearTimeout(copyResetTimer);
            setCopyButtonLabel("已复制");
            if (copyStatus) copyStatus.textContent = "主页链接已复制，请粘贴到默认浏览器中打开。";
            copyResetTimer = window.setTimeout(() => {
              setCopyButtonLabel("复制主页链接");
              if (copyStatus) copyStatus.textContent = "";
            }, 3000);
          })
          .catch(() => {
            if (copyStatus) copyStatus.textContent = "复制失败，请长按上方的链接手动复制。";
          });
      });
    }
  }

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
