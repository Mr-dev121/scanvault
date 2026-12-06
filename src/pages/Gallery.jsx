import { useEffect, useRef, useState } from "react";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";

/* ------------------------------------------------------------------
   GALLERY PAGE
   Only real screenshots are shown here. There are no generated or
   concept images. All image data lives in this file.
------------------------------------------------------------------- */

const galleryCategories = ["All", "Mobile App", "Admin Portal"];

const galleryGroups = [
  {
    category: "Mobile App",
    title: "Mobile app screens",
    meta: "Captured from the Flutter build",
  },
  {
    category: "Admin Portal",
    title: "Admin portal screens",
    meta: "Captured from the Laravel Filament portal",
  },
];

const galleryItems = [
  {
    id: "mobile-welcome",
    title: "Welcome screen",
    category: "Mobile App",
    src: "/assets/images/mobile-app/mobile-welcome-screen.jpeg",
    caption:
      "Real capture from the Flutter app: branded welcome screen with a single login entry point.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-login",
    title: "Token-based login",
    category: "Mobile App",
    src: "/assets/images/mobile-app/mobile-login-screen.jpeg",
    caption:
      "Real capture: email and password sign-in. The app exchanges the credentials for a Sanctum token before loading folders.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-folders",
    title: "Folder navigator",
    category: "Mobile App",
    src: "/assets/images/mobile-app/mobile-folder-list.jpeg",
    caption:
      "Real capture: nested folders with image, video and PDF counts. Edit, share and delete actions sit on each folder card.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-upload",
    title: "Upload confirmation",
    category: "Mobile App",
    src: "/assets/images/mobile-app/mobile-upload-confirmation.jpeg",
    caption:
      "Real capture: the app asks for confirmation before sending queued media to the server, then reports the result.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "mobile-selection",
    title: "Batch photo selection",
    category: "Mobile App",
    src: "/assets/images/mobile-app/mobile-batch-selection.jpeg",
    caption:
      "Real capture: several images selected inside a folder, ready to upload as one confirmed batch.",
    credit: "Captured from the ScanVault mobile application",
  },
  {
    id: "admin-create-user",
    title: "Create user form",
    category: "Admin Portal",
    src: "/assets/images/admin-module/admin-create-user-form.jpeg",
    caption:
      "Real portal capture: name, email, password, role and max limit fields, with the available limit shown below the form.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-manager-filled",
    title: "Creating a manager account",
    category: "Admin Portal",
    src: "/assets/images/admin-module/admin-create-manager-filled.jpeg",
    caption:
      "Real portal capture: the same form completed for a manager with a max limit of four users.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-limit",
    title: "Creation limit reached",
    category: "Admin Portal",
    src: "/assets/images/admin-module/admin-creation-limit-reached.jpeg",
    caption:
      "Real portal capture: when the available limit reaches zero, the guardrail blocks the form and asks the admin to contact the super admin.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-manager-list",
    title: "Manager list",
    category: "Admin Portal",
    src: "/assets/images/admin-module/admin-manager-list.jpeg",
    caption:
      "Real portal capture: searchable manager table with email, maximum limit, edit and delete actions.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-user-photos",
    title: "User photo explorer",
    category: "Admin Portal",
    src: "/assets/images/admin-module/admin-user-photos.jpeg",
    caption:
      "Real portal capture: user cards with photo totals and a folder search bar for opening a user's media.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
  {
    id: "admin-assign-user",
    title: "Assign user to company",
    category: "Admin Portal",
    src: "/assets/images/admin-module/admin-assign-user-company.jpeg",
    caption:
      "Real portal capture: tenant assignment screen used to move an existing account into a company workspace.",
    credit: "Captured from the ScanVault Laravel Filament portal",
  },
];

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const closeRef = useRef(null);

  const filtered =
    category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);

  const activeItem = activeIndex === null ? null : filtered[activeIndex];

  useEffect(() => {
    setActiveIndex(null);
  }, [category]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % filtered.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + filtered.length) % filtered.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered.length]);

  const countFor = (name) =>
    name === "All" ? galleryItems.length : galleryItems.filter((item) => item.category === name).length;

  return (
    <>
      <PageHero
        eyebrow="Interface gallery"
        title="Real screenshots from the app and the portal"
        text="Every image on this page is a real capture from the ScanVault Flutter app or the Laravel Filament portal. No mockups, no generated previews."
        breadcrumb={[{ label: "Gallery" }]}
        note={`${galleryItems.length} real screenshots · click any card to open the lightbox`}
      />

      <section className="section">
        <div className="container-vault">
          <div className="filter-row" role="group" aria-label="Filter gallery by module">
            {galleryCategories.map((name) => (
              <button
                key={name}
                type="button"
                className={`filter-btn ${category === name ? "is-active" : ""}`}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
                <span className="filter-btn__count">{countFor(name)}</span>
              </button>
            ))}
          </div>

          {galleryGroups
            .filter((group) => category === "All" || category === group.category)
            .map((group) => {
              const items = filtered.filter((item) => item.category === group.category);
              const isMobile = group.category === "Mobile App";

              return (
                <section
                  className="gallery-group"
                  key={group.category}
                  aria-label={group.title}
                >
                  <div className="gallery-group__head">
                    <h3 className="gallery-group__title">{group.title}</h3>
                    <span className="gallery-group__meta">
                      {items.length} screens · {group.meta}
                    </span>
                  </div>

                  <div
                    className={`gallery-grid ${isMobile ? "gallery-grid--mobile" : "gallery-grid--portal"}`}
                  >
                    {items.map((item, index) => (
                      <Reveal key={item.id} delay={(index % 4) * 60}>
                        <button
                          type="button"
                          className="gallery-card"
                          onClick={() =>
                            setActiveIndex(filtered.findIndex((entry) => entry.id === item.id))
                          }
                          aria-label={`Open ${item.title} in the lightbox`}
                        >
                          <span
                            className={`gallery-card__media ${
                              isMobile
                                ? "gallery-card__media--contain"
                                : "gallery-card__media--wide"
                            }`}
                          >
                            <img src={item.src} alt={item.caption} />
                            <span className="gallery-card__zoom" aria-hidden="true">
                              <i className="bi bi-arrows-fullscreen" />
                            </span>
                          </span>
                          <span className="gallery-card__body">
                            <span className="gallery-card__title">{item.title}</span>
                            <span className="gallery-card__cat">{item.category}</span>
                            <span className="gallery-card__tags">
                              <span className="badge-soft badge-soft--real">
                                <i className="bi bi-camera" aria-hidden="true" /> Real screenshot
                              </span>
                            </span>
                          </span>
                        </button>
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}

          <div className="legend-row">
            <span className="badge-soft badge-soft--real">
              <i className="bi bi-camera" aria-hidden="true" /> Real screenshot
            </span>
            <p>Captured from the actual ScanVault mobile app or Laravel Filament portal.</p>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Why this matters"
                title="Real product images build real trust"
                text="A portfolio gallery should show what exists. Every image here comes from the working app or portal, so you can compare the website story with the actual screens."
              />
              <p>
                The refreshed mobile captures show the folder counts, the folder tabs and the real
                upload dialog. The portal captures show the Filament sidebar, validation messages and
                the “limit reached” state.
              </p>
              <p>
                The interactive demos elsewhere on the site use sample data. They are labelled as
                demos, not presented as live product screenshots.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel">
                <h3 style={{ fontSize: "1.05rem" }}>What is shown here</h3>
                <div className="stat-band" style={{ marginBottom: "20px" }}>
                  <div className="stat-band__item">
                    <div className="stat-band__value">{galleryItems.length}</div>
                    <div className="stat-band__label">Real screenshots</div>
                  </div>
                  <div className="stat-band__item">
                    <div className="stat-band__value">0</div>
                    <div className="stat-band__label">Generated previews</div>
                  </div>
                </div>
                <ul className="check-list">
                  <li>Mobile screens: real captures from the Flutter build.</li>
                  <li>Portal screens: real captures from the Filament portal.</li>
                  <li>No concept images or AI-generated mockups are used.</li>
                </ul>
                <Button to="/modules/admin" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                  Read about the admin module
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
              title="See the screens inside their modules"
              text="The gallery shows what the system looks like. The module pages explain what each screen controls."
              actions={[
                { to: "/modules", label: "Explore modules", icon: "bi-layers" },
                { to: "/features/mobile-app", label: "Mobile app details", variant: "ghost", icon: "bi-phone" },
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
              <p>{activeItem.category} · Real screenshot · {activeItem.credit}</p>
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
              onClick={() => setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)}
              aria-label="Previous image"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>

            <figure className="lightbox__figure">
              <img src={activeItem.src} alt={activeItem.caption} />
            </figure>

            <button
              type="button"
              className="lightbox__nav"
              onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
              aria-label="Next image"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox__foot">
            <p style={{ margin: "0 0 4px" }}>{activeItem.caption}</p>
            {activeIndex + 1} / {filtered.length} · Use arrow keys to navigate, Esc to close
          </div>
        </div>
      )}
    </>
  );
}
