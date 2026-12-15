import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  PAGES,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_OWNER,
  SOCIAL_PROFILES,
} from "../seo/pages.js";

/*
  ==========================================================================
  SEARCH AND SHARE TAGS FOR EVERY PUBLIC PAGE
  ==========================================================================

  One effect keeps the document head correct on every route:
  title, description, canonical link, Open Graph, X (Twitter) cards,
  robots rule and JSON-LD structured data.

  Set VITE_SITE_URL in frontend/.env.local for the live address. Without it
  the code uses the address in the browser, so local links stay correct.
*/

const DEFAULT_IMAGE = "/uploads/scan-vault-logo.png";

function siteBase() {
  const configured = (import.meta.env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");
  if (configured) return configured;

  return `${window.location.origin}${import.meta.env.BASE_URL}`.replace(/\/+$/, "");
}

function absoluteUrl(path) {
  const clean = path.startsWith("/") ? path : `/${path}`;

  return `${siteBase()}${clean === "/" ? "/" : clean}`;
}

function upsertMeta(key, content, useProperty = false) {
  const attribute = useProperty ? "property" : "name";
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`);

  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }

  tag.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id);

  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(data);
}

function structuredData(page, url) {
  const base = siteBase();
  const image = absoluteUrl(DEFAULT_IMAGE);

  const graph = [
    {
      "@type": "Organization",
      "@id": `${base}/#organization`,
      name: SITE_OWNER,
      url: "https://techstrota.com",
      logo: image,
      email: "info@techstrota.com",
      telephone: "+91 81288 40055",
      sameAs: SOCIAL_PROFILES,
      brand: { "@type": "Brand", name: SITE_NAME },
    },
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: `${base}/`,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${base}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${base}/#app`,
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android",
      description:
        "ScanVault scans paper documents with a phone camera and keeps them in safe online folders for users, managers and admins.",
      installUrl: PLAY_STORE_URL,
      downloadUrl: PLAY_STORE_URL,
      publisher: { "@id": `${base}/#organization` },
      screenshot: image,
    },
  ];

  if (page) {
    graph.push({
      "@type": "WebPage",
      "@id": url,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${base}/#website` },
      inLanguage: "en",
      primaryImageOfPage: image,
    });

    if (page.path !== "/") {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${base}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.title.split(" — ")[0],
            item: url,
          },
        ],
      });
    }
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES.find((entry) => entry.path === pathname);
    const found = Boolean(page);
    const title = page ? page.title : `Page Not Found — ${SITE_NAME}`;
    const description = page
      ? page.description
      : "This page does not exist on ScanVault. Open the home page to see the product, the modules and the gallery.";
    const url = absoluteUrl(pathname);
    const image = absoluteUrl(DEFAULT_IMAGE);

    document.title = title;

    upsertMeta("description", description);
    upsertMeta("author", SITE_OWNER);
    upsertMeta(
      "robots",
      found
        ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        : "noindex, follow",
    );

    if (found) {
      upsertLink("canonical", url);
    } else {
      // A missing page has no canonical address of its own.
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    upsertMeta("og:type", found ? "website" : "article", true);
    upsertMeta("og:site_name", SITE_NAME, true);
    upsertMeta("og:locale", "en_US", true);
    upsertMeta("og:title", title, true);
    upsertMeta("og:description", description, true);
    upsertMeta("og:url", url, true);
    upsertMeta("og:image", image, true);
    upsertMeta("og:image:alt", `${SITE_NAME} logo`, true);

    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:title", title);
    upsertMeta("twitter:description", description);
    upsertMeta("twitter:image", image);
    upsertMeta("twitter:image:alt", `${SITE_NAME} logo`);

    upsertJsonLd("seo-structured-data", structuredData(page ?? null, url));
  }, [pathname]);

  return null;
}
