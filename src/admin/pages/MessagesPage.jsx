import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAdminAuth } from "../AdminAuth.jsx";
import Icon from "../AdminIcons.jsx";
import { adminApi } from "../adminApi.js";
import { formatDate, initialOf, stripWhitespace, truncate } from "../adminUtils.js";
import Flash from "../Flash.jsx";

export default function MessagesPage() {
  const { setUnread } = useAdminAuth();
  const [params, setParams] = useSearchParams();
  const filter = params.get("filter") === "unread" ? "unread" : "all";
  const view = Number(params.get("view")) || 0;

  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [flash, setFlash] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");

    try {
      const result = await adminApi.getMessages({ filter, view });
      setData(result);
      setUnread(result.unread ?? 0);
      setStatus("ready");
    } catch (error) {
      setFlash({ type: "error", text: error.message || "The contact message list could not be loaded." });
      setStatus("error");
    }
  }, [filter, view, setUnread]);

  useEffect(() => {
    load();
  }, [load]);

  const changeFilter = (nextFilter) => {
    const next = new URLSearchParams();
    if (nextFilter === "unread") next.set("filter", "unread");
    setParams(next);
  };

  const openMessage = (id) => {
    const next = new URLSearchParams();
    if (filter === "unread") next.set("filter", "unread");
    next.set("view", String(id));
    setParams(next);
  };

  const closeMessage = () => {
    const next = new URLSearchParams();
    if (filter === "unread") next.set("filter", "unread");
    setParams(next);
  };

  const runAction = async (action, id) => {
    setBusyId(id);
    setFlash(null);

    try {
      const result = await adminApi.messageAction(action, id);
      setFlash({ type: "success", text: result.message });

      // Closing the detail reloads the list without re-opening the message,
      // which would immediately mark a message we just set to unread as read.
      if ((action === "delete" || action === "mark_unread") && view === id) {
        closeMessage();
        return;
      }

      await load();
    } catch (error) {
      setFlash({ type: "error", text: error.message || "The contact message action could not be completed." });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = (message) => {
    if (!window.confirm(`Delete the contact message from ${message.name} permanently?`)) return;
    runAction("delete", message.id);
  };

  const handleMarkAllRead = async () => {
    setFlash(null);

    try {
      const result = await adminApi.markAllMessagesRead();
      setFlash({ type: "success", text: result.message });
      await load();
    } catch (error) {
      setFlash({ type: "error", text: error.message || "The messages could not be updated." });
    }
  };

  if (status === "loading" && !data) {
    return (
      <section className="panel" role="status" aria-live="polite">
        <h2>Loading the contact inbox…</h2>
        <p className="muted">Loading your messages.</p>
      </section>
    );
  }

  if (status === "error" && !data) {
    return (
      <>
        {flash && <Flash type={flash.type}>{flash.text}</Flash>}
        <section className="panel">
          <h2>The contact inbox could not be loaded</h2>
          <p>Make sure Apache and MySQL are running in XAMPP, then try again.</p>
          <div className="actions">
            <button className="btn" type="button" onClick={load}>Try again</button>
          </div>
        </section>
      </>
    );
  }

  const messages = data?.messages ?? [];
  const selected = data?.selected ?? null;
  const total = data?.total ?? 0;
  const unread = data?.unread ?? 0;

  return (
    <>
      {flash && <Flash type={flash.type}>{flash.text}</Flash>}

      <div className="page-intro">
        <div>
          <h2 className="page-intro__title">Contact inbox</h2>
          <p className="page-intro__text">
            Every message sent from the website contact form arrives here.
          </p>
        </div>
        <div className="page-intro__meta">
          <span className="pill pill--read">{total} total</span>
          <span className={`pill ${unread > 0 ? "pill--unread" : "pill--read"}`}>{unread} unread</span>
        </div>
      </div>

      <div className="filters" aria-label="Filter contact messages">
        <button type="button" className={filter === "all" ? "is-active" : ""} onClick={() => changeFilter("all")}>
          All ({total})
        </button>
        <button type="button" className={filter === "unread" ? "is-active" : ""} onClick={() => changeFilter("unread")}>
          Unread ({unread})
        </button>
      </div>

      {selected && (
        <section className="panel message-detail" id={`message-${selected.id}`}>
          <div className="message-detail__head">
            <div className="message-detail__identity">
              <span className="avatar" aria-hidden="true">{initialOf(selected.name)}</span>
              <div>
                <h2>{selected.name}</h2>
                <p>Message #{selected.id} · {formatDate(selected.createdAt)}</p>
              </div>
            </div>
            <div className="message-detail__tools">
              <span className={`pill ${selected.isRead ? "pill--read" : "pill--unread"}`}>
                {selected.isRead ? "Read" : "Unread"}
              </span>
              <button className="btn btn--ghost btn--small" type="button" onClick={closeMessage}>
                Back to list
              </button>
            </div>
          </div>

          <dl className="message-detail__meta">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject || "Your message"}`)}`}>
                  {selected.email}
                </a>
              </dd>
            </div>
            {selected.phone !== "" && (
              <div>
                <dt>Phone</dt>
                <dd><a href={`tel:${selected.phone}`}>{selected.phone}</a></dd>
              </div>
            )}
            <div>
              <dt>Subject</dt>
              <dd>{selected.subject || "No subject"}</dd>
            </div>
            <div>
              <dt>Received</dt>
              <dd>{formatDate(selected.createdAt, false)}</dd>
            </div>
            {selected.ipAddress !== "" && (
              <div>
                <dt>IP address</dt>
                <dd>{selected.ipAddress}</dd>
              </div>
            )}
          </dl>

          <div className="message-detail__body">
            <h3>Message</h3>
            <p>{selected.message}</p>
          </div>

          <div className="message-detail__actions">
            <a
              className="btn btn--small"
              href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject || "Your message"}`)}`}
            >
              <Icon name="messages" /> Reply by email
            </a>

            <button
              className="btn btn--ghost btn--small"
              type="button"
              onClick={() => runAction("mark_unread", selected.id)}
              disabled={busyId === selected.id}
            >
              Mark as unread
            </button>

            <button
              className="btn btn--danger btn--small"
              type="button"
              onClick={() => handleDelete(selected)}
              disabled={busyId === selected.id}
            >
              <Icon name="trash" /> Delete message
            </button>
          </div>
        </section>
      )}

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>{filter === "unread" ? "Unread contact messages" : "All contact messages"}</h2>
            <p className="panel__sub">
              {filter === "unread"
                ? `${messages.length} unread · click a message to open it`
                : `Showing ${messages.length} of ${total} · click a message to open it`}
            </p>
          </div>
          {unread > 0 && (
            <button className="btn btn--ghost btn--small" type="button" onClick={handleMarkAllRead}>
              Mark all as read
            </button>
          )}
        </div>

        {messages.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state__icon"><Icon name="messages" /></span>
            <h3>{filter === "unread" ? "No unread contact messages" : "No contact messages yet"}</h3>
            <p>
              {filter === "unread"
                ? "You are all caught up. New enquiries will appear here."
                : "Messages sent from the site contact form will appear here."}
            </p>
          </div>
        ) : (
          <div className="table-wrap" role="region" aria-label="Contact messages table" tabIndex={0}>
            <table className="data-table">
              <caption className="sr-only">Contact messages received from the website form</caption>
              <thead>
                <tr>
                  <th scope="col" className="cell-status"><span className="sr-only">Status</span></th>
                  <th scope="col" className="cell-from">From</th>
                  <th scope="col" className="cell-contact">Contact</th>
                  <th scope="col" className="cell-message">Message</th>
                  <th scope="col" className="cell-received">Received</th>
                  <th scope="col" className="cell-actions"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {messages.map((message) => {
                  const isSelected = selected && selected.id === message.id;

                  return (
                    <tr
                      key={message.id}
                      className={`${message.isRead ? "" : "is-unread"}${isSelected ? " is-selected" : ""} is-clickable`}
                      onClick={(event) => {
                        if (event.target.closest("a, button, input, select, textarea, label, form")) return;
                        openMessage(message.id);
                      }}
                    >
                      <td className="cell-status">
                        <span className="status-dot" aria-hidden="true"></span>
                        <span className="sr-only">{message.isRead ? "Read" : "Unread"}</span>
                      </td>
                      <td className="cell-from">
                        <div className="table-person">
                          <span className="avatar" aria-hidden="true">{initialOf(message.name)}</span>
                          <span className="table-person__text">
                            <strong>{message.name}</strong>
                            <small>#{message.id}</small>
                          </span>
                        </div>
                      </td>
                      <td className="cell-contact">
                        <div className="table-contact">
                          <a
                            href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject || "Your message"}`)}`}
                            title={message.email}
                          >
                            {message.email}
                          </a>
                          {message.phone !== "" && (
                            <small><a href={`tel:${message.phone}`} title={message.phone}>{message.phone}</a></small>
                          )}
                        </div>
                      </td>
                      <td className="cell-message">
                        <button
                          type="button"
                          className="table-message link-button"
                          onClick={() => openMessage(message.id)}
                          title={`Open message from ${message.name}`}
                        >
                          <strong className={`table-message__subject${message.subject === "" ? " is-muted" : ""}`}>
                            {message.subject || "No subject"}
                          </strong>
                          <span className="table-message__preview" title={truncate(stripWhitespace(message.message), 260)}>
                            {truncate(stripWhitespace(message.message), 110)}
                          </span>
                        </button>
                      </td>
                      <td className="cell-received">
                        <span className="table-date">
                          <time dateTime={message.createdAt || undefined}>{formatDate(message.createdAt, false)}</time>
                        </span>
                      </td>
                      <td className="cell-actions">
                        <div className="table-actions">
                          <button
                            className="icon-btn"
                            type="button"
                            title={message.isRead ? "Mark as unread" : "Mark as read"}
                            aria-label={`Mark message from ${message.name} as ${message.isRead ? "unread" : "read"}`}
                            onClick={() => runAction(message.isRead ? "mark_unread" : "mark_read", message.id)}
                            disabled={busyId === message.id}
                          >
                            <Icon name={message.isRead ? "messages" : "check"} />
                          </button>
                          <button
                            className="icon-btn icon-btn--danger"
                            type="button"
                            title="Delete message"
                            aria-label={`Delete message from ${message.name}`}
                            onClick={() => handleDelete(message)}
                            disabled={busyId === message.id}
                          >
                            <Icon name="trash" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
