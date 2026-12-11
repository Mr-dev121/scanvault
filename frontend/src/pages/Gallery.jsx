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
   The request itself lives in src/api.js (getGalleryImages), so this
   file only worries about what the visitor sees.

   Nothing is hardcoded here, so hiding or deleting a photo in the
   dashboard removes it from this page too.
------------------------------------------------------------------- */

/* The three gallery sections. The admin panel stores one of these keys on
   every image, so this page can show the mobile screens and the admin panel
   screens separately instead of one long mixed grid. */
const SECTIONS = [
  {
    key: "mobile",
    title: "Mobile app",
    note: "Screens from the ScanVault mobile app, from sign-in to uploads.",
  },
  {
    key: "admin",
    title: "Admin panel",
    note: "Screens from the PHP admin dashboard behind the site.",
  },
  {
    key: "other",
    title: "Other images",
    note: "Everything else the team shared.",
  },
];

function toPhoto(image) {
  const title = image.title || image.name || "Untitled media";

  return {
    id: `photo-${image.id}`,
    title,
    alt: image.alt || title,
    src: image.url,
    section: SECTIONS.some((section) => section.key === image.category)
      ? image.category
      : "other",
    caption:
      image.source === "url"
        ? "Linked from an external image URL in the admin panel."
        : "Uploaded through the admin panel.",
    kind: image.source === "url" ? "Linked image" : "Uploaded image",
    isVideo: /^video\//.test(image.mimeType || ""),
  };
}

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [brokenIds, setBrokenIds] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const closeRef = useRef(null);
  const requestId = useRef(0);

  const loadPhotos = useCallback(async () => {
    const currentRequest = requestId.current + 1;
    requestId.current = currentRequest;

    setStatus("loading");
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
  const groups = SECTIONS.map((section) => ({
    ...section,
    items: photos
      .map((photo, index) => ({ photo, index }))
      .filter(({ photo }) => photo.section === section.key),
  })).filter((section) => section.items.length > 0);

  const heroNote =
    status === "loading"
      ? "Loading the latest photos…"
      : status === "error"
        ? "Gallery currently unavailable"
        : photos.length === 0
          ? "No photos yet"
          : `${photos.length} ${photos.length === 1 ? "photo" : "photos"} · click any card to open the lightbox`;

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photos shared by the ScanVault team"
        text="This gallery is managed from the ScanVault admin panel. Every photo you see here was added there — nothing is fixed in the site code."
        breadcrumb={[{ label: "Gallery" }]}
        note={heroNote}
      />

      <section className="section">
        <div className="container-vault">
          {status === "loading" && (
            <div className="gallery-state" role="status" aria-live="polite">
              <span className="gallery-state__icon">
                <i className="bi bi-arrow-repeat" aria-hidden="true" />
              </span>
              <h2>Loading photos…</h2>
              <p>Fetching the latest photos from the admin panel.</p>
            </div>
          )}

          {status === "error" && (
            <div className="gallery-state" role="status">
              <span className="gallery-state__icon">
                <i className="bi bi-image" aria-hidden="true" />
              </span>
              <h2>Gallery images not found</h2>
              <p>
                We could not reach the photo gallery right now. If the site server was just
                restarted, give it a moment and try again.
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
              <p>Photos added in the admin panel will appear here automatically.</p>
            </div>
          )}

          {status === "ready" && photos.length > 0 && (
            <>
              {groups.map((group) => (
                <section className="gallery-group" key={group.key} aria-labelledby={`gallery-${group.key}`}>
                  <div className="gallery-group__head">
                    <div>
                      <h2 className="gallery-group__title" id={`gallery-${group.key}`}>
                        {group.title}
                      </h2>
                      <p className="gallery-group__note">{group.note}</p>
                    </div>
                    <span className="gallery-group__meta">
                      {group.items.length} {group.items.length === 1 ? "image" : "images"}
                    </span>
                  </div>

                  <div
                    className={`gallery-grid${group.key === "mobile" ? " gallery-grid--mobile" : ""}`}
                  >
                    {group.items.map(({ photo, index }) => {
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
                                  <span>Image not found</span>
                                </span>
                              </span>
                              <span className="gallery-card__body">
                                <span className="gallery-card__title">{photo.title}</span>
                                <span className="gallery-card__cat">This photo could not be loaded</span>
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
                </section>
              ))}

              <div className="legend-row">
                <span className="badge-soft">
                  <i className="bi bi-images" aria-hidden="true" />
                  {photos.length} {photos.length === 1 ? "photo" : "photos"}
                </span>
                <p>Every photo here is managed in the admin panel.</p>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Managed gallery"
                title="One place to manage every photo"
                text="The admin panel is the single source for this page. Add a photo, hide it, or remove it, and the gallery here follows."
              />
              <p>
                Photos can be uploaded as a file or added with an image URL, and each one is filed
                under Mobile app, Admin panel or Other images — so the page stays tidy as it grows.
              </p>
              <p>
                The interactive demos elsewhere on the site still use sample data and are labelled
                as demos. They are not presented as live gallery photos.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel">
                <h3 style={{ fontSize: "1.05rem" }}>How this gallery works</h3>
                <div className="stat-band" style={{ marginBottom: "20px" }}>
                  <div className="stat-band__item">
                    <div className="stat-band__value">
                      {status === "ready" ? photos.length : "—"}
                    </div>
                    <div className="stat-band__label">Photos live now</div>
                  </div>
                  <div className="stat-band__item">
                    <div className="stat-band__value">Admin</div>
                    <div className="stat-band__label">Managed from</div>
                  </div>
                </div>
                <ul className="check-list">
                  <li>Add photos in the dashboard under Gallery.</li>
                  <li>Only photos marked visible are shown here.</li>
                  <li>Hidden or deleted photos disappear on the next visit.</li>
                </ul>
                <Button to="/contact" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                  Ask about the gallery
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
              title="See what the ScanVault system can do"
              text="The gallery shows the photos the team shares. The feature and module pages explain the scanning, storage and access model behind them."
              actions={[
                { to: "/features", label: "Explore features", icon: "bi-stars" },
                { to: "/contact", label: "Talk to the team", variant: "ghost", icon: "bi-envelope" },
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
            <p style={{ margin: "0 0 4px" }}>{activeItem.caption}</p>
            {activeIndex + 1} / {photos.length} · Use arrow keys to navigate, Esc to close
          </div>
        </div>
      )}
    </>
  );
}
