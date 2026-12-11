import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAdminAuth } from "../AdminAuth.jsx";
import Icon from "../AdminIcons.jsx";
import { adminApi } from "../adminApi.js";
import { formatDate, initialOf, stripWhitespace, truncate } from "../adminUtils.js";
import Flash from "../Flash.jsx";

export default function DashboardPage() {
  const { user, setUnread } = useAdminAuth();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setStatus("loading");
    setError("");

    try {
      const result = await adminApi.getDashboard();
      setData(result);
      setUnread(result.stats?.unread ?? 0);
      setStatus("ready");
    } catch (loadError) {
      setError(loadError.message || "The dashboard could not be loaded.");
      setStatus("error");
    }
  }, [setUnread]);

  useEffect(() => {
    load();
  }, [load]);

  const displayName = user?.displayName || user?.username || "Administrator";

  if (status === "loading") {
    return (
      <section className="panel" role="status" aria-live="polite">
        <h2>Loading the dashboard…</h2>
        <p className="muted">Loading your totals.</p>
      </section>
    );
  }

  if (status === "error" || !data) {
    return (
      <>
        <Flash type="error">{error}</Flash>
        <section className="panel">
          <h2>Dashboard could not load</h2>
          <p>Check that the website backend is running, then try again.</p>
          <ol className="steps">
            <li>Start <strong>Apache</strong> and <strong>MySQL</strong> in the XAMPP Control Panel.</li>
            <li>If this is a fresh install, open <Link to="/admin/setup">setup</Link>.</li>
            <li>Press Try again.</li>
          </ol>
          <div className="actions">
            <button className="btn" type="button" onClick={load}>Try again</button>
          </div>
        </section>
      </>
    );
  }

  const { stats, recentMessages, recentImages } = data;

  return (
    <>
      <section className="dash-hero dash-hero--simple">
        <div className="dash-hero__main">
          <p className="dash-hero__eyebrow"><Icon name="spark" /> Dashboard</p>
          <h2>Welcome back, {displayName}.</h2>
          <p className="dash-hero__text">
            Upload photos to your gallery and read the messages people send you.
          </p>
          <div className="actions">
            <Link className="btn" to="/admin/gallery"><Icon name="upload" /> Add a photo</Link>
            <Link className="btn btn--ghost" to="/admin/messages">
              Contact inbox
              {stats.unread > 0 && <span className="btn__count">{stats.unread}</span>}
            </Link>
          </div>
        </div>
      </section>

      <section className="kpi-grid kpi-grid--two" aria-label="Totals">
        <Link className="kpi" to="/admin/gallery">
          <span className="kpi__icon kpi__icon--amber"><Icon name="gallery" /></span>
          <span className="kpi__body">
            <span className="kpi__label">Photos in gallery</span>
            <span className="kpi__value">{stats.images}</span>
            <span className="kpi__meta">Tap to add or edit photos</span>
          </span>
          <span className="kpi__go"><Icon name="arrow" /></span>
        </Link>

        <Link className="kpi" to="/admin/messages">
          <span className="kpi__icon kpi__icon--violet"><Icon name="messages" /></span>
          <span className="kpi__body">
            <span className="kpi__label">Messages</span>
            <span className="kpi__value">{stats.messages}</span>
            <span className="kpi__meta">
              {stats.unread > 0 ? `${stats.unread} new and unread` : "All caught up"}
            </span>
          </span>
          <span className="kpi__go"><Icon name="arrow" /></span>
        </Link>
      </section>

      <div className="dash-grid">
        <section className="panel">
          <div className="panel__head">
            <div>
              <h2>Latest messages</h2>
            </div>
            <Link className="btn btn--ghost btn--small" to="/admin/messages">View all</Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="empty-state empty-state--small">
              <span className="empty-state__icon"><Icon name="messages" /></span>
              <h3>No contact messages yet</h3>
              <p>Messages sent from the site contact form will appear here.</p>
            </div>
          ) : (
            recentMessages.map((message) => (
              <article key={message.id} className={`message${message.isRead ? "" : " message--unread"}`}>
                <div className="message__head">
                  <span className="message__avatar">{initialOf(message.name)}</span>
                  <div className="message__who">
                    <h3>{message.name}</h3>
                    <p>{formatDate(message.createdAt)}</p>
                  </div>
                  {!message.isRead && <span className="pill pill--unread">New</span>}
                </div>
                <p className="message__body">{truncate(stripWhitespace(message.message), 160)}</p>
                <div className="message__actions">
                  <Link className="btn btn--ghost btn--small" to={`/admin/messages?view=${message.id}`}>
                    Open message
                  </Link>
                </div>
              </article>
            ))
          )}
        </section>

        <section className="panel">
          <div className="panel__head">
            <div>
              <h2>Recent photos</h2>
            </div>
            <Link className="btn btn--ghost btn--small" to="/admin/gallery">Manage</Link>
          </div>

          {recentImages.length === 0 ? (
            <div className="empty-state empty-state--small">
              <span className="empty-state__icon"><Icon name="image" /></span>
              <h3>No photos yet</h3>
              <p>Upload the first photo from the gallery page.</p>
            </div>
          ) : (
            <div className="recent-grid">
              {recentImages.map((image) => (
                <Link key={image.id} className="recent-card" to="/admin/gallery">
                  <img src={image.src} alt="" loading="lazy" referrerPolicy="no-referrer" />
                  <span>{image.title}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

    </>
  );
}
