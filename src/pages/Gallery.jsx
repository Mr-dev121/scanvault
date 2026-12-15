import { useCallback, useEffect, useRef, useState } from "react";
import { getGalleryImages } from "../services/api.js";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

/* ------------------------------------------------------------------
   GALLERY PAGE
   Every photo comes from the admin panel through backend/api/images.php.
   The request itself lives in src/services/api.js (getGalleryImages), so this
   file only worries about what the visitor sees.

   Nothing is hardcoded here, so hiding or deleting a photo in the
   dashboard removes it from this page too.
------------------------------------------------------------------- */

/* Six photos per page: three columns by two rows. Every section keeps its
   own page number, so moving through Admin Panel photos does not move the
   Mobile Application photos. */
const PAGE_SIZE = 6;

/* The gallery sections, in display order: Admin Panel, Manager Panel and
   the user's Mobile Application get their own sections. The admin panel
   stores one of these keys on every image, so this page can show each
   product area separately instead of one long mixed grid. */
const SECTIONS = [
  {
    key: "admin",
    title: "Admin Panel",
    note: "Real screens from the admin panel — company, managers and limits.",
  },
  {
    key: "manager",
    title: "Manager Panel",
    note: "Real screens from the manager panel — team capacity and review queue.",
  },
  {
    key: "mobile",
    title: "Mobile Application",
    note: "Real screens from the user's mobile app — sign-in to upload.",
  },
  {
    key: "other",
    title: "Other Photos",
    note: "Everything else the team shared.",
  },
];

/* Which section a photo belongs to. The stored category wins; as a safety
   net, photos whose original file name starts with "manager-" (the naming
   used for manager panel screenshots) land in Manager Panel even if they
   were filed under another section. */
function sectionFor(image) {
  const name = (image.name || "").toLowerCase();
  if (image.category === "manager" || name.startsWith("manager-")) {
    return "manager";
  }
  return SECTIONS.some((section) => section.key === image.category)
    ? image.category
    : "other";
}

/* Page numbers to show: all of them for a short list, otherwise the first,
   the last and the pages around the current one, with a gap. */
function pageWindow(page, pageCount) {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (unused, index) => index + 1);
  }

  const chosen = [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((number) => number >= 1 && number <= pageCount)
    .sort((a, b) => a - b);

  const window = [];
  chosen.forEach((number, index) => {
    if (index > 0 && number - chosen[index - 1] > 1) window.push(`gap-${number}`);
    window.push(number);
  });

  return window;
}

/* One pager per gallery section. It only moves its own section, and it
   brings the first row of that section back into view. */
function Pager({ page, pageCount, onChange, label }) {
  if (pageCount <= 1) return null;

  const go = (event, next) => {
    onChange(next);
    event.currentTarget
      .closest(".gallery-group")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="gallery-pager" aria-label={`${label} pages`}>
      <button
        type="button"
        className="gallery-pager__btn"
        onClick={(event) => go(event, page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <i className="bi bi-chevron-left" aria-hidden="true" />
      </button>

      {pageWindow(page, pageCount).map((entry) =>
        typeof entry === "string" ? (
          <span className="gallery-pager__gap" key={entry} aria-hidden="true">…</span>
        ) : (
          <button
            key={entry}
            type="button"
            className={`gallery-pager__btn${entry === page ? " is-active" : ""}`}
            onClick={(event) => go(event, entry)}
            aria-current={entry === page ? "page" : undefined}
          >
            {entry}
          </button>
        ),
      )}

      <button
        type="button"
        className="gallery-pager__btn"
        onClick={(event) => go(event, page + 1)}
        disabled={page === pageCount}
        aria-label="Next page"
      >
        <i className="bi bi-chevron-right" aria-hidden="true" />
      </button>
    </nav>
  );
}

function toPhoto(image) {
  const title = image.title || image.name || "Untitled media";

  return {
    id: `photo-${image.id}`,
    title,
    alt: image.alt || title,
    src: image.url,
    section: sectionFor(image),
    caption:
      image.source === "url"
        ? "Shared via a web link in the admin panel."
        : "Uploaded via the admin panel.",
    kind: image.source === "url" ? "Web photo" : "Uploaded photo",
    isVideo: /^video\//.test(image.mimeType || ""),
  };
}

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [brokenIds, setBrokenIds] = useState([]);
  const [pages, setPages] = useState({});
  const [activeIndex, setActiveIndex] = useState(null);
  const closeRef = useRef(null);
  const requestId = useRef(0);

  const loadPhotos = useCallback(async () => {
    const currentRequest = requestId.current + 1;
    requestId.current = currentRequest;

    setStatus("loading");
    setPages({});
    setActiveIndex(null);

    try {
      const images = await getGalleryImages();
      if (currentRequest !== requestId.current) return;

      setPhotos(images.map(toPhoto));
      setBrokenIds([]);
      setStatus("ready");
    } catch {
      if (currentRequest !== requestId.current) return;

      setPhotos([]);
      setBrokenIds([]);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadPhotos();
  }, [loadPhotos]);

  const markBroken = useCallback((id) => {
    setBrokenIds((current) => (current.includes(id) ? current : [...current, id]));
    setActiveIndex(null);
  }, []);

  const activeItem = activeIndex === null ? null : photos[activeIndex];

  useEffect(() => {
    if (!activeItem) return undefined;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem, photos.length]);

  // Add the position in the full list, so the lightbox can keep navigating
  // with the arrow keys even though the grid is split into sections.
  // Admin Panel, Manager Panel and Mobile Application always get a section;
  // Other Photos only appears when a photo is filed there.
  const groups = SECTIONS.map((section) => ({
    ...section,
    items: photos
      .map((photo, index) => ({ photo, index }))
      .filter(({ photo }) => photo.section === section.key),
  })).filter(
    (section) => section.key !== "other" || section.items.length > 0,
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Real photos, straight from the app"
        text="Every photo here is added by the team in the admin panel — nothing is built into the site. Add or hide a photo there, and it changes here too."
        breadcrumb={[{ label: "Gallery" }]}
      />

      <section className="section">
        <div className="container-vault">
          {status === "loading" && (
            <div className="gallery-state" role="status" aria-live="polite">
              <span className="gallery-state__icon">
                <i className="bi bi-arrow-repeat" aria-hidden="true" />
              </span>
              <h2>Loading photos…</h2>
              <p>Getting the latest photos for you…</p>
            </div>
          )}

          {status === "error" && (
            <div className="gallery-state" role="status">
              <span className="gallery-state__icon">
                <i className="bi bi-image" aria-hidden="true" />
              </span>
              <h2>Photos couldn't load</h2>
              <p>
                Sorry — we couldn't reach the gallery just now. Give it a moment and tap
                "Try again".
              </p>
              <Button variant="outline" icon="bi-arrow-clockwise" onClick={loadPhotos}>
                Try again
              </Button>
            </div>
          )}

          {status === "ready" && photos.length === 0 && (
            <div className="gallery-state" role="status">
              <span className="gallery-state__icon">
                <i className="bi bi-images" aria-hidden="true" />
              </span>
              <h2>No photos yet</h2>
              <p>The team hasn't shared photos yet. Check back soon!</p>
            </div>
          )}

          {status === "ready" && photos.length > 0 && (
            <>
              {groups.map((group) => {
                const pageCount = Math.max(1, Math.ceil(group.items.length / PAGE_SIZE));
                const page = Math.min(pages[group.key] || 1, pageCount);
                const visibleItems = group.items.slice(
                  (page - 1) * PAGE_SIZE,
                  page * PAGE_SIZE,
                );

                return (
                <section className="gallery-group" key={group.key} aria-labelledby={`gallery-${group.key}`}>
                  <div className="gallery-group__head">
                    <div>
                      <h2 className="gallery-group__title" id={`gallery-${group.key}`}>
                        {group.title}
                      </h2>
                      <p className="gallery-group__note">{group.note}</p>
                    </div>
                  </div>

                  {group.items.length === 0 && (
                    <p className="gallery-group__empty">
                      No photos in this section yet — the team adds them in the admin panel.
                    </p>
                  )}

                  <div
                    className={`gallery-grid${group.key === "mobile" ? " gallery-grid--mobile" : ""}`}
                    hidden={group.items.length === 0}
                  >
                    {visibleItems.map(({ photo, index }) => {
                      const isBroken = brokenIds.includes(photo.id);
                      const mediaClass = `gallery-card__media${
                        group.key === "mobile" ? " gallery-card__media--contain" : ""
                      }`;

                      return (
                        <Reveal key={photo.id} delay={(index % 4) * 60}>
                          {isBroken ? (
                            <div className="gallery-card gallery-card--missing">
                              <span className={mediaClass}>
                                <span className="gallery-card__missing">
                                  <i className="bi bi-image" aria-hidden="true" />
                                  <span>Photo can't be shown</span>
                                </span>
                              </span>
                              <span className="gallery-card__body">
                                <span className="gallery-card__title">{photo.title}</span>
                                <span className="gallery-card__cat">This photo couldn't load.</span>
                              </span>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="gallery-card"
                              onClick={() => setActiveIndex(index)}
                              aria-label={`Open ${photo.title} in the lightbox`}
                            >
                              <span className={mediaClass}>
                                {photo.isVideo ? (
                                  <video src={photo.src} controls preload="metadata" />
                                ) : (
                                  <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    loading="lazy"
                                    decoding="async"
                                    onError={() => markBroken(photo.id)}
                                  />
                                )}
                                <span className="gallery-card__zoom" aria-hidden="true">
                                  <i className="bi bi-arrows-fullscreen" />
                                </span>
                              </span>
                              <span className="gallery-card__body">
                                <span className="gallery-card__title">{photo.title}</span>
                                <span className="gallery-card__cat">{photo.kind}</span>
                              </span>
                            </button>
                          )}
                        </Reveal>
                      );
                    })}
                  </div>

                  <Pager
                    page={page}
                    pageCount={pageCount}
                    label={group.title}
                    onChange={(next) =>
                      setPages((current) => ({ ...current, [group.key]: next }))
                    }
                  />
                </section>
                );
              })}

            </>
          )}
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Always up to date"
                title="One place manages every photo"
                text="This gallery reads directly from the admin panel. Add, hide or delete a photo there — this page updates itself."
              />
              <p>
                Photos can be uploaded as a file or added with a web link, and each one is filed
                under Admin Panel, Manager Panel, Mobile Application or Other Photos — so the
                page stays tidy as it grows.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel">
                <h3 style={{ fontSize: "1.05rem" }}>How it works</h3>
                <ul className="check-list" style={{ marginTop: "16px" }}>
                  <li>The team adds photos in the dashboard's Gallery section.</li>
                  <li>Only photos marked "visible" appear here.</li>
                  <li>Hide or delete one there — it's gone here on the next visit.</li>
                </ul>
                <Button to="/contact" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                  Ask us about photos
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Want to see it in action?"
              text="These photos show the real system. Feature and module pages explain how scanning, storage and access work behind them."
              actions={[
                { to: "/features", label: "See features", icon: "bi-stars" },
                { to: "/contact", label: "Talk to us", variant: "ghost", icon: "bi-envelope" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} preview`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="lightbox__top">
            <div>
              <h3>{activeItem.title}</h3>
              <p>
                {activeItem.kind} · {activeItem.caption}
              </p>
            </div>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
              ref={closeRef}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox__stage">
            <button
              type="button"
              className="lightbox__nav"
              onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous image"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>

            <figure className="lightbox__figure">
              {activeItem.isVideo
                ? <video src={activeItem.src} controls autoPlay preload="metadata" />
                : <img src={activeItem.src} alt={activeItem.alt} />}
            </figure>

            <button
              type="button"
              className="lightbox__nav"
              onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
              aria-label="Next image"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox__foot">
            <p style={{ margin: 0 }}>Use the arrow keys to browse · Esc to close</p>
          </div>
        </div>
      )}
    </>
  );
}
