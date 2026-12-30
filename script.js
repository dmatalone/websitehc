const SITE_BANNER = {
  enabled: true,
  message: "Holiday Closures: Hollywood Cinema is closed December 24–30 for Christmas and employee time off, and December 31, 2026–January 1, 2027, for New Year’s Eve and New Year’s Day. Have a safe, healthy, and happy holiday season!",
  endAt: "2027-01-02T00:00:00-06:00"
};

window.addEventListener("DOMContentLoaded", () => {
  const shouldShowBanner = SITE_BANNER.enabled && Date.now() < new Date(SITE_BANNER.endAt).getTime();
  let banner = document.querySelector(".banner");
  if (shouldShowBanner) {
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "banner";
      const bannerInner = document.createElement("div");
      bannerInner.className = "banner-inner";
      const bannerText = document.createElement("span");
      bannerText.setAttribute("data-banner-text", "");
      bannerInner.appendChild(bannerText);
      banner.appendChild(bannerInner);
      const header = document.querySelector(".header");
      if (header) header.before(banner);
      else document.body.prepend(banner);
    }
    const bannerText = banner.querySelector("[data-banner-text]");
    if (bannerText) bannerText.textContent = SITE_BANNER.message;
    const oldLink = banner.querySelector("[data-banner-link]");
    if (oldLink) oldLink.remove();
  } else if (banner) {
    banner.remove();
  }

  const menuBtn = document.querySelector(".menu-btn");
  const mobile = document.querySelector(".mobile");

  if (menuBtn && mobile) {
    // Place the mobile panel outside the sticky, backdrop-filtered header.
    // Mobile Safari otherwise treats fixed children as header-sized panels.
    document.body.appendChild(mobile);
    if (!mobile.id) mobile.id = "hollywood-mobile-nav";
    menuBtn.setAttribute("aria-controls", mobile.id);

    const positionMobileMenu = () => {
      const header = document.querySelector(".header");
      if (header) {
        const bottom = Math.max(0, Math.min(window.innerHeight, header.getBoundingClientRect().bottom));
        mobile.style.top = bottom + "px";
      }
    };
    const setMobileMenu = (open) => {
      positionMobileMenu();
      mobile.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      menuBtn.textContent = open ? "×" : "☰";
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobile.setAttribute("aria-hidden", String(!open));
      if (open) mobile.scrollTop = 0;
    };

    mobile.setAttribute("aria-hidden", "true");
    menuBtn.addEventListener("click", () => setMobileMenu(!mobile.classList.contains("open")));
    mobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobile.classList.contains("open")) {
        setMobileMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener("resize", () => {
      positionMobileMenu();
      if (window.innerWidth > 1000 && mobile.classList.contains("open")) setMobileMenu(false);
    });
    window.addEventListener("scroll", () => {
      if (mobile.classList.contains("open")) positionMobileMenu();
    }, { passive: true });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });

  const chatForm = document.querySelector("#chatForm");

  if (chatForm) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const input = document.querySelector("#chatInput");
      const body = document.querySelector(".chat-body");

      if (!input || !body) return;

      const text = input.value.trim();

      if (!text) return;

      const userBubble = document.createElement("div");
      userBubble.className = "bubble user";
      userBubble.textContent = text;
      body.appendChild(userBubble);

      const botBubble = document.createElement("div");
      botBubble.className = "bubble";
      botBubble.textContent =
        "Thanks! This demo can be connected to your real Hollywood Cinema support or AI system.";

      setTimeout(() => {
        body.appendChild(botBubble);
        body.scrollTop = body.scrollHeight;
      }, 350);

      input.value = "";
      body.scrollTop = body.scrollHeight;
    });
  }

  requestAnimationFrame(() => {
    document.body.classList.add("page-ready");
  });

  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");

      if (
        !href ||
        href.startsWith("#") ||
        link.target === "_blank"
      ) {
        return;
      }

      event.preventDefault();
      document.body.classList.remove("page-ready");

      setTimeout(() => {
        window.location.href = href;
      }, 65);
    });
  });

  const footerText =
    document.querySelector(".copyright") ||
    document.querySelector(".footer-bottom p") ||
    document.querySelector("footer p");

  if (footerText) {
    footerText.textContent =
      "Hollywood Cinema™ is a trademark of the Hollywood Cinema Corporation.";

    let updatedText = document.querySelector(".site-last-updated");

    if (!updatedText) {
      updatedText = document.createElement("p");
      updatedText.className = "site-last-updated";
      footerText.insertAdjacentElement("afterend", updatedText);
    }

    updatedText.textContent =
      "Site last updated: Wednesday, December 30th around 11:50 AM CST.";
  }
});
