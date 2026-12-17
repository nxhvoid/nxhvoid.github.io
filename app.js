(() => {
  const config = window.NXHVOID_CONFIG || {};
  const root = document.documentElement;
  root.classList.add("has-js");

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Menü öffnen");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Menü öffnen" : "Menü schließen");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const hero = document.querySelector(".hero-backdrop");
  if (hero && !reduceMotion) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY * 0.08, 34);
        hero.style.setProperty("--hero-shift", `${offset}px`);
        ticking = false;
      });
    }, { passive: true });
  }

  const downloadButton = document.getElementById("download-button");
  const downloadStatus = document.getElementById("download-status-text");
  const versionNode = document.getElementById("current-version");
  const version = typeof config.currentVersion === "string" ? config.currentVersion.trim() : "";
  const downloadSize = typeof config.downloadSize === "string" ? config.downloadSize.trim() : "";
  if (version && versionNode) versionNode.textContent = version;

  function officialHttpUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" || url.protocol === "http:" ? url : null;
    } catch {
      return null;
    }
  }

  const downloadUrl = officialHttpUrl(config.downloadUrl);
  if (downloadButton && downloadUrl) {
    downloadButton.href = downloadUrl.href;
    downloadButton.setAttribute("download", "");
    downloadButton.removeAttribute("target");
    downloadButton.removeAttribute("rel");
    downloadButton.removeAttribute("aria-disabled");
    downloadButton.removeAttribute("tabindex");
    downloadButton.classList.remove("button-disabled");
    downloadButton.classList.add("button-primary");
    downloadButton.textContent = "Download Launcher";
    if (downloadStatus) {
      const details = [version ? `Version ${version}` : "", downloadSize].filter(Boolean).join(" · ");
      downloadStatus.textContent = `Offizieller Download · Windows${details ? ` · ${details}` : ""}`;
    }
  }

  const releasesUrl = officialHttpUrl(config.releasesUrl);
  const releaseList = document.getElementById("release-list");
  if (releasesUrl && releaseList) loadReleases(releasesUrl, releaseList);

  async function loadReleases(url, container) {
    try {
      const response = await fetch(url.href, { headers: { Accept: "application/vnd.github+json" } });
      if (!response.ok) throw new Error(`Release-Feed antwortet mit ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Der Release-Feed hat ein unerwartetes Format.");

      const releases = data.filter((release) => release && !release.draft && release.tag_name).slice(0, 5);
      if (releases.length === 0) return;
      container.replaceChildren();

      releases.forEach((release) => {
        const article = document.createElement("article");
        article.className = "news-entry";
        const date = document.createElement("time");
        date.className = "news-entry-date";
        const parsedDate = release.published_at ? new Date(release.published_at) : null;
        if (parsedDate && !Number.isNaN(parsedDate.getTime())) {
          date.dateTime = parsedDate.toISOString();
          date.textContent = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium" }).format(parsedDate);
        } else {
          date.textContent = "Datum nicht angegeben";
        }

        const copy = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = release.name || release.tag_name;
        const description = document.createElement("p");
        description.className = "news-entry-copy";
        description.textContent = typeof release.body === "string" && release.body.trim()
          ? release.body.trim()
          : "Keine Release-Notizen hinterlegt.";
        copy.append(title, description);

        const tag = document.createElement("span");
        tag.className = "news-entry-version";
        tag.textContent = release.tag_name;
        article.append(date, copy, tag);
        container.append(article);
      });
    } catch (error) {
      const message = document.createElement("p");
      message.className = "noscript-note";
      message.textContent = "Neuigkeiten konnten gerade nicht geladen werden. Bitte später erneut versuchen.";
      container.replaceChildren(message);
      console.info("Der konfigurierte Release-Feed ist nicht verfügbar.", error);
    }
  }
})();

