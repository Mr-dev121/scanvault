import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import CTA from "../components/CTA.jsx";
import PhoneFrame from "../components/PhoneFrame.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import StatCounter from "../components/StatCounter.jsx";
import { publicAsset } from "../utils/helpers.js";

/* The first seconds of the recording show the Android home screen and the
   Play Store page. The hero starts at the point where the ScanVault app is
   already open, so the first frame matches the poster screenshot. */
const HERO_VIDEO_START = 22.5;

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.techstrota.scanvault.business";

/* ------------------------------------------------------------------
   HOME PAGE
   Every section on this page lives in this one file so it is easy to
   read, change and explain. Shared design pieces (Button, CTA,
   SectionTitle, Reveal, StatCounter) stay in src/components.
------------------------------------------------------------------- */

const homepageFeatures = [
  {
    id: "scanning",
    icon: "bi-camera",
    title: "Scan with your phone",
    text: "Take a photo of the paper, check it looks clear, and save it straight into the right folder.",
    tag: "Phone app",
  },
  {
    id: "folders",
    icon: "bi-folder2-open",
    title: "Folders that make sense",
    text: "Keep every file in a company, team or project folder — no more searching a messy phone gallery.",
    tag: "Organised",
  },
  {
    id: "search",
    icon: "bi-search",
    title: "Find any document fast",
    text: "Search by file name, folder or date. Find it in seconds, not minutes.",
    tag: "Fast",
  },
  {
    id: "roles",
    icon: "bi-shield-lock",
    title: "3 clear access levels",
    text: "Users scan, managers check, admins control. Everyone sees only their own work.",
    tag: "Safe",
  },
  {
    id: "limits",
    icon: "bi-speedometer2",
    title: "Limits you control",
    text: "Admins set a user limit for each manager. When it's full, new accounts stop — with a clear message why.",
    tag: "Control",
  },
];

const modules = [
  {
    slug: "user",
    tier: "Level 3",
    name: "User Module",
    icon: "bi-phone",
    preview: "Phone app workspace",
    summary:
      "Works from the phone app: scan papers, make folders and upload files to the vault. Sees only their own files.",
    points: [
      "My documents and folders",
      "Scan with the camera or upload a file",
      "Search by name, folder or date",
      "Profile and settings",
    ],
  },
  {
    slug: "manager",
    tier: "Level 2",
    name: "Manager Module",
    icon: "bi-people",
    preview: "Team workspace",
    summary:
      "Creates accounts for the team, checks the documents they upload, and stays inside the limit set by the admin.",
    points: [
      "Team dashboard with usage",
      "Create and manage team users",
      "See, check and download photos",
      "Reports for their own team only",
    ],
  },
  {
    slug: "admin",
    tier: "Level 1",
    name: "Admin Module",
    icon: "bi-buildings",
    preview: "Whole company control",
    summary:
      "Runs the whole company: creates managers, sets limits and can check every document in the company.",
    points: [
      "Company dashboard and totals",
      "Create managers and set limits",
      "See all user photos and backups",
      "Permissions and settings",
    ],
  },
];

const flowSteps = [
  {
    title: "Admin sets up",
    text: "Creates the company, adds managers, and sets a user limit for each one.",
  },
  {
    title: "Manager adds the team",
    text: "Creates accounts for field staff and checks the documents they upload.",
  },
  {
    title: "User scans on phone",
    text: "Scans paper documents into folders and uploads them from the app.",
  },
  {
    title: "Files stay safe & separate",
    text: "Each company's files are kept apart — nobody can see another company's documents.",
  },
];

const stack = [
  { icon: "bi-phone", title: "Flutter phone app", text: "One app for Android phones." },
  { icon: "bi-window-stack", title: "Laravel dashboards", text: "Admin and manager screens in the browser." },
  { icon: "bi-database", title: "MySQL", text: "Keeps users, folders and files organised." },
  { icon: "bi-braces", title: "Safe connection (API)", text: "How the phone app talks to the system." },
  { icon: "bi-key", title: "Safe sign-in", text: "Secure login for every app request." },
  { icon: "bi-cloud", title: "File storage", text: "A safe place for your photos and PDFs." },
];

function FeatureCard({ icon, title, text, tag }) {
  return (
    <div className="feature-card">
      <div className="feature-card__icon">
        <i className={`bi ${icon}`} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {tag && <span className="feature-card__tag">{tag}</span>}
    </div>
  );
}

function ModuleCard({ module }) {
  return (
    <Link
      to={`/modules/${module.slug}`}
      className="module-card"
      style={{ color: "inherit" }}
      aria-label={`Open the ${module.name} page`}
    >
      <div className="module-card__top">
        <div className="module-card__icon">
          <i className={`bi ${module.icon}`} aria-hidden="true" />
        </div>
        <span className="module-card__tier">{module.tier}</span>
      </div>
      <h3>{module.name}</h3>
      <p>{module.summary}</p>
      <ul className="module-card__list">
        {module.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="module-card__foot">
        <span className="link-arrow">
          Explore module
          <i className="bi bi-arrow-right" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  // Respect reduced-motion: show the poster frame instead of autoplaying video.
  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const heroVideoRef = useRef(null);

  // Pause the hero demo when it scrolls out of view so the heavy video does
  // not keep downloading/playing off-screen.
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || reduceMotion || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <>
      <section className="hero">
        <div className="container-vault hero__inner">
          <div className="hero__content">
            <h1>
              Scan, organise and control <span className="accent">every document</span>
            </h1>
            <p className="hero__lead">
              Scan papers with your phone, save them in neat folders, and let your manager and
              admin check everything in one safe place.
            </p>
            <div className="btn-row">
              <Button href={PLAY_STORE_URL} icon="bi-google-play" iconRight="bi-arrow-up-right" size="lg">
                Get it on Google Play
              </Button>
              <Button to="/features" variant="ghost" iconRight="bi-arrow-right" size="lg">
                Explore features
              </Button>
            </div>
            <ul className="hero__meta">
              <li>
                <i className="bi bi-check-circle-fill" aria-hidden="true" /> Android app on Google
                Play
              </li>
              <li>
                <i className="bi bi-check-circle-fill" aria-hidden="true" /> Admin, Manager &amp;
                User roles
              </li>
              <li>
                <i className="bi bi-check-circle-fill" aria-hidden="true" /> Company data kept
                separate
              </li>
            </ul>
          </div>

          <div className="hero-visual hero__visual">
            <div className="hero-stage">
              <div className="hero-visual__phone">
                <PhoneFrame className="hero-phone">
                  <video
                    ref={heroVideoRef}
                    src={publicAsset("/uploads/scanvault.mp4")}
                    poster={publicAsset("/uploads/mobile-folder-list.jpeg")}
                    autoPlay={!reduceMotion}
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(event) => {
                      const video = event.currentTarget;
                      if (
                        Number.isFinite(video.duration) &&
                        video.duration > HERO_VIDEO_START + 1
                      ) {
                        video.currentTime = HERO_VIDEO_START;
                      }
                      if (!reduceMotion) {
                        video.play().catch(() => {});
                      }
                    }}
                    onEnded={(event) => {
                      const video = event.currentTarget;
                      if (
                        Number.isFinite(video.duration) &&
                        video.duration > HERO_VIDEO_START + 1
                      ) {
                        video.currentTime = HERO_VIDEO_START;
                      }
                      video.play().catch(() => {});
                    }}
                    aria-label="ScanVault mobile app demo walkthrough"
                  />
                </PhoneFrame>
              </div>
            </div>
            <p className="hero__caption">
              <i className="bi bi-play-circle" aria-hidden="true" /> Live demo — ScanVault Android
              app
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container-vault">
          <Reveal className="stat-band">
            <StatCounter value={380} suffix="K+" label="Documents managed" />
            <StatCounter value={99.9} decimals={1} suffix="%" label="Uptime you can trust" />
            <StatCounter value={3} suffix=" levels" label="Access for every role" />
            <StatCounter value={100} suffix="%" label="Companies kept separate" />
          </Reveal>
          <p className="text-muted-vault mt-32" style={{ fontSize: "0.78rem", marginBottom: 0 }}>
            These numbers come from the ScanVault product plan. This website only shows the
            product — it doesn't store your files.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="What is ScanVault?"
                title="Paper chaos, sorted in one place."
                text="A phone scanner plus an online dashboard in one. Your team scans into folders. Your manager and admin control who sees what."
              />
              <p>
                Sound familiar? A bill sits on one phone as 'IMG_2041'. A signed form hides in a
                chat thread. Nobody knows who uploaded what. ScanVault fixes all of that — every
                file gets a folder, an owner and clear access.
              </p>
              <ul className="check-list">
                <li>Scan on your phone, save straight into a folder.</li>
                <li>Managers and admins check team files online.</li>
                <li>Every company's files stay completely separate.</li>
              </ul>
              <Button to="/about" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                Read our story
              </Button>
            </Reveal>

            <Reveal variant="right" delay={120}>
              <div className="mockup-frame">
                <figure className="shot shot--dark" style={{ margin: 0 }}>
                  <img
                    src={publicAsset("/uploads/admin-user-photos.jpeg")}
                    alt="ScanVault admin portal showing user cards and their photo totals"
                  />
                </figure>
              </div>
              <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                Real screenshot from the dashboard. See more in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Made simple"
              title="Everything you need, in one place"
              text="Five everyday superpowers — from phone camera to a safe, findable folder."
              center
            />
          </Reveal>

          <div className="grid-3">
            {homepageFeatures.map((feature, index) => (
              <Reveal key={feature.id} delay={index * 70}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/features" variant="outline" iconRight="bi-arrow-right">
              View all features
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="For every person in the team"
              title="One vault, three different views"
              text="Each person gets their own pages — only what they need. Tap a card to see exactly what they can do."
              center
            />
          </Reveal>

          <div className="grid-3">
            {modules.map((module, index) => (
              <Reveal key={module.slug} delay={index * 90}>
                <ModuleCard module={module} />
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/modules" variant="outline" iconRight="bi-arrow-right">
              Compare all modules
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="How it works"
                title="One simple chain, start to finish"
                text="Admin adds manager. Manager adds team. Team scans documents. Everything lands safely in the vault."
              />
              <p>
                Nobody signs up alone — each person is added by the one above them. So every
                upload always belongs to the right company, team and folder.
              </p>
              <Button to="/modules/admin" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                See what the admin controls
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="workflow">
                {flowSteps.map((step, index) => (
                  <div className="workflow-step" key={step.title}>
                    <span className="workflow-step__index">0{index + 1}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Under the hood"
              title="Simple, trusted tools"
              text="The real app runs on proven Flutter and Laravel tools. This website is a separate, fast React build."
              center
            />
          </Reveal>

          <div className="tech-grid">
            {stack.map((item, index) => (
              <Reveal key={item.title} className="tech-item" delay={index * 60}>
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/about#technology" variant="ghost" iconRight="bi-arrow-right">
              Why we picked each tool
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              eyebrow="Take the tour"
              title="See the whole system in 2 minutes"
              text="Tap through the features, meet each role, then browse real screenshots in the gallery."
              actions={[
                { to: "/modules", label: "See the modules", icon: "bi-layers" },
                { to: "/contact", label: "Talk to us", variant: "ghost", icon: "bi-chat-dots" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
