// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.pilatesbreathandcontrol.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.pilatesbreathandcontrol.com/","title_tag":"Pilates Classes Hertfordshire | Pilates Breath & Control","meta_description":"Experienced APPI instructor offering reformer and mat Pilates in Bishop's Stortford & Sawbridgeworth. Beginner, pre/postnatal, aerial, older adults. Book online today."},{"page_url":"https://www.pilatesbreathandcontrol.com/book-online","title_tag":"Online Pilates Booking | Pilates Breath & Control","meta_description":"Reserve group, reformer and private Pilates classes in Bishop's Stortford & Sawbridgeworth. Pay online via the booking portal. Beginners welcome."},{"page_url":"https://www.pilatesbreathandcontrol.com/calendar","title_tag":"Pilates Class Schedule | Pilates Breath & Control","meta_description":"View the live Pilates class schedule for Bishop's Stortford & Sawbridgeworth. See times for mat, reformer, beginner and private sessions. Book online."},{"page_url":"https://www.pilatesbreathandcontrol.com/bookonline","title_tag":"Book Online Pilates | Pilates Breath & Control","meta_description":"Create an account and book mat, reformer or private Pilates classes online. Join live Zoom classes or in-person sessions in Hertfordshire via the booking portal."},{"page_url":"https://www.pilatesbreathandcontrol.com/plans-pricing","title_tag":"Beginner Pilates Classes | Pilates Breath & Control","meta_description":"Prices for reformer, mat and private Pilates sessions. Pay-as-you-go or buy block plans for beginners to advanced. Purchase plans and book online."},{"page_url":"https://www.pilatesbreathandcontrol.com/practise-at-home","title_tag":"Core Strength Pilates | Pilates Breath & Control","meta_description":"Follow easy tutorials to build core strength and practice Pilates at home. Videos and technique tips for beginners and established practitioners."},{"page_url":"https://www.pilatesbreathandcontrol.com/blog-1","title_tag":"Pilates for Older Adults | Pilates Breath & Control","meta_description":"Read expert posts on Pilates for older adults, rehab, breathing and spine health. Practical guidance to improve strength, balance and mobility."},{"page_url":"https://www.pilatesbreathandcontrol.com/blog","title_tag":"Pre and Post Natal Pilates | Pilates Breath & Control","meta_description":"Tips and articles on pre and post natal Pilates, breathing techniques and recovery. Support for pregnancy, postpartum strength and safe practice."},{"page_url":"https://www.pilatesbreathandcontrol.com/faq","title_tag":"Private Pilates Instructor | Pilates Breath & Control","meta_description":"Frequently asked questions on class sizes, levels, booking and payments. Info on private instructor sessions and group mat/reformer classes in Hertfordshire."}],"keywords":["pilates classes hertfordshire","reformer pilates bishops stortford","beginner pilates classes","online pilates booking","aerial pilates sawbridgeworth","private pilates instructor hertfordshire","pilates for older adults","core strength pilates","mat pilates classes bishops stortford","pre and post natal pilates"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Pilates Breath & Control",
  "url": "https://www.pilatesbreathandcontrol.com/",
  "telephone": "+447503539438",
  "email": "BCPilates18@gmail.com",
  "description": "Pilates instructor offering group and private mat and reformer classes based in Hertfordshire (Bishop's Stortford and Sawbridgeworth). Classes include mixed abilities, beginners to advanced, pre- and post-natal, orthopaedic rehabilitation and specialised work for older adults and neurological conditions.",
  "image": "https://www.pilatesbreathandcontrol.com/quality_auto/Breath%20and%20Control%20Pilates%20Logo.png",
  "logo": "https://static.wixstatic.com/media/c957eb_089a353d39fb4b91aaae7fe7bb375863%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/c957eb_089a353d39fb4b91aaae7fe7bb375863%7Emv2.png",
  "founder": {
    "@type": "Person",
    "name": "Rebecca Young"
  },
  "areaServed": [
    "Bishop's Stortford",
    "Sawbridgeworth",
    "Hertfordshire"
  ],
  "knowsAbout": [
    "APPI Mat & Reformer",
    "Beginners & Advanced Pilates",
    "Pre and Post Natal",
    "Children & Teens",
    "Orthopaedic Conditions",
    "Older Adults",
    "Aerial Pilates",
    "Hyper-mobility conditions",
    "Shoulder Rehabilitation",
    "Osteoporosis and Scoliosis",
    "Neurological conditions including MS and fibromyalgia"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+447503539438",
    "contactType": "customer service",
    "email": "BCPilates18@gmail.com",
    "areaServed": [
      "Bishop's Stortford",
      "Sawbridgeworth",
      "Hertfordshire"
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "price": "10.00",
      "priceCurrency": "GBP",
      "itemOffered": {
        "@type": "Service",
        "name": "Group Mat Pilates Class (pay as you go)",
        "description": "In-person group mat Pilates classes suitable for mixed abilities (pay as you go)."
      },
      "url": "https://www.pilatesbreathandcontrol.com/book-online"
    },
    {
      "@type": "Offer",
      "price": "50.00",
      "priceCurrency": "GBP",
      "itemOffered": {
        "@type": "Service",
        "name": "6x Group Mat Pilates Classes (bundle)",
        "description": "Bundle for 6 group mat Pilates classes. Validity as stated on site."
      },
      "url": "https://www.pilatesbreathandcontrol.com/book-online"
    },
    {
      "@type": "Offer",
      "price": "20.00",
      "priceCurrency": "GBP",
      "itemOffered": {
        "@type": "Service",
        "name": "Single Reformer Class (drop-in)",
        "description": "Single reformer class (pay as you go)."
      },
      "url": "https://www.pilatesbreathandcontrol.com/book-online"
    },
    {
      "@type": "Offer",
      "price": "60.00",
      "priceCurrency": "GBP",
      "itemOffered": {
        "@type": "Service",
        "name": "4x Reformer Pilates Classes (bundle)",
        "description": "Bundle of 4 reformer Pilates classes. See site for bundle validity."
      },
      "url": "https://www.pilatesbreathandcontrol.com/book-online"
    },
    {
      "@type": "Offer",
      "price": "35.00",
      "priceCurrency": "GBP",
      "itemOffered": {
        "@type": "Service",
        "name": "Private 1-1 Mat or Reformer Session",
        "description": "One-to-one private mat or reformer classes (1 hour) at the studio or via Zoom if you have a reformer."
      },
      "url": "https://www.pilatesbreathandcontrol.com/book-online"
    },
    {
      "@type": "Offer",
      "price": "175.00",
      "priceCurrency": "GBP",
      "itemOffered": {
        "@type": "Service",
        "name": "6x Private Sessions (bundle)",
        "description": "Bundle for 6 private mat or reformer 1-1 classes. Validity as stated on site."
      },
      "url": "https://www.pilatesbreathandcontrol.com/book-online"
    }
  ],
  "potentialAction": {
    "@type": "BookAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.pilatesbreathandcontrol.com/book-online",
      "actionPlatform": [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/AndroidPlatform",
        "http://schema.org/iOSPlatform"
      ]
    },
    "result": {
      "@type": "Reservation",
      "reservationStatus": "http://schema.org/ReservationPending"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
