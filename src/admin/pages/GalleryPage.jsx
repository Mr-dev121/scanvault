import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../AdminIcons.jsx";
import { adminApi } from "../adminApi.js";
import { formatFileSize, truncate } from "../adminUtils.js";
import Flash, { FlashStack } from "../Flash.jsx";

/* Six photos per page in each section: three columns by two rows. Every
   section keeps its own page number. */
const PAGE_SIZE = 6;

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

/** Read one value from a form element by name. */
function formValue(form, name, fallback = "") {
  const value = form.get(name);
  return typeof value === "string" ? value : fallback;
}

export default function GalleryPage() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [flash, setFlash] = useState([]);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploadCategory, setUploadCategory] = useState("mobile");
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [pageByCategory, setPageByCategory] = useState({});
  const fileInput = useRef(null);

  const showFlash = (type, text) => setFlash([{ type, text }]);

  const load = useCallback(async () => {
    try {
      const result = await adminApi.getGallery();
      setData(result);
      setStatus("ready");
    } catch (error) {
      setStatus("error");
      showFlash("error", error.message || "The gallery could not be loaded.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const next = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPreviews(next);

    return () => next.forEach((preview) => URL.revokeObjectURL(preview.url));
  }, [files]);

  // Close the edit popup with the Escape key.
  useEffect(() => {
    if (editId === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setEditId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editId]);

  const categories = data?.categories ?? [];
  const images = data?.images ?? [];
  const summary = data?.summary ?? { total: 0, visible: 0 };
  const editImage = images.find((image) => image.id === editId) || null;
  const closeEditor = () => setEditId(null);

  // One count per section, so the summary line never shows "undefined".
  const counts = categories.map(
    (category) => images.filter((image) => image.category === category.key).length,
  );

  const addFiles = (list) => {
    const chosen = Array.from(list || []).filter((file) =>
      file.type.startsWith("image/") ||
      file.type === "video/mp4" ||
      file.type === "video/webm"
    );

    // Reset the input so picking the same file again still fires onChange.
    if (fileInput.current) fileInput.current.value = "";
    if (chosen.length === 0) return;

    // Add to the current selection instead of replacing it.
    setFiles((current) => {
      const seen = new Set(current.map((file) => `${file.name}:${file.size}:${file.lastModified}`));
      return [
        ...current,
        ...chosen.filter((file) => !seen.has(`${file.name}:${file.size}:${file.lastModified}`)),
      ];
    });
    setFlash([]);
  };

  const clearFiles = () => {
    setFiles([]);
    if (fileInput.current) fileInput.current.value = "";
  };

  // Remove one chosen file before the upload starts.
  const removeFile = (index) => {
    setFiles((current) => current.filter((unused, fileIndex) => fileIndex !== index));
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    if (files.length === 0) {
      showFlash("error", "Choose at least one image or video to upload.");
      return;
    }

    setUploading(true);
    setFlash([]);

    try {
      const form = new FormData();
      form.append("action", "upload");
      form.append("category", uploadCategory);
      files.forEach((file) => form.append("media[]", file));

      const result = await adminApi.uploadImages(form);
      showFlash(result.saved > 0 ? (result.errors?.length ? "warning" : "success") : "error", result.message);
      clearFiles();
      await load();
    } catch (error) {
      showFlash("error", error.message || "The images could not be uploaded.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddUrl = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setFlash([]);

    try {
      const result = await adminApi.addImageUrl({
        url: formValue(form, "url").trim(),
        title: formValue(form, "title").trim(),
        altText: formValue(form, "alt_text").trim(),
        category: formValue(form, "category", "other"),
      });
      showFlash("success", result.message);
      formElement.reset();
      await load();
    } catch (error) {
      showFlash("error", error.message || "The image URL could not be saved.");
    }
  };

  const handleUpdate = async (event, image) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusyId(image.id);
    setFlash([]);

    try {
      const result = await adminApi.updateImage({
        id: image.id,
        title: formValue(form, "title").trim(),
        altText: formValue(form, "alt_text").trim(),
        url: formValue(form, "url").trim(),
        category: formValue(form, "category", "other"),
        sortOrder: Number(formValue(form, "sort_order", "0")) || 0,
        isVisible: form.get("is_visible") !== null,
      });
      showFlash("success", result.message);
      setEditId(null);
      await load();
    } catch (error) {
      showFlash("error", error.message || "The image details could not be saved.");
    } finally {
      setBusyId(null);
    }
  };

  /* Change one section's page number and bring that section back into view,
     so the new photos are not left above the screen edge. */
  const goToPage = (event, categoryKey, nextPage) => {
    setPageByCategory((current) => ({ ...current, [categoryKey]: nextPage }));
    event.currentTarget
      .closest(".photo-group")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDelete = async (image) => {
    if (!window.confirm("Delete this image permanently?")) return;

    setBusyId(image.id);
    setFlash([]);

    try {
      const result = await adminApi.deleteImage(image.id);
      showFlash("success", result.message);
      await load();
    } catch (error) {
      showFlash("error", error.message || "The image could not be deleted.");
    } finally {
      setBusyId(null);
    }
  };

  if (status === "loading") {
    return (
      <section className="panel" role="status" aria-live="polite">
        <h2>Loading the gallery…</h2>
        <p className="muted">Loading your photos.</p>
      </section>
    );
  }

  if (status === "error") {
    return (
      <>
        <FlashStack messages={flash} />
        <section className="panel">
          <h2>The gallery could not be loaded</h2>
          <p>Make sure Apache and MySQL are running in XAMPP, then try again.</p>
          <div className="actions">
            <button className="btn" type="button" onClick={load}>Try again</button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <FlashStack messages={flash} />

      <div className="page-intro">
        <div>
          <h2 className="page-intro__title">
            {summary.total === 1 ? "1 photo" : `${summary.total} photos`} in your gallery
          </h2>
          <p className="page-intro__text">
            {categories
              .map((category, index) => `${counts[index]} ${category.label.toLowerCase()}`)
              .join(" · ")}
          </p>
        </div>
      </div>

      <div className="split split--wide">
        <section className="panel">
          <div className="panel__head">
            <div>
              <h2>Add photos</h2>
              <p className="panel__sub">
                Drag images into the box or click it to browse. You can choose several at once.
              </p>
            </div>
          </div>

          <form className="form-stack" onSubmit={handleUpload}>
            <div className="field">
              <label htmlFor="upload-category">Add to section</label>
              <select
                id="upload-category"
                name="category"
                value={uploadCategory}
                onChange={(event) => setUploadCategory(event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category.key} value={category.key}>{category.label}</option>
                ))}
              </select>
              <span className="label-hint">
                The section decides where the media appears on the public gallery page.
              </span>
            </div>

            <label
              className={`dropzone${dragging ? " is-dragging" : ""}`}
              htmlFor="images"
              onDragEnter={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                addFiles(event.dataTransfer.files);
              }}
            >
              <span className="dropzone__icon"><Icon name="upload" /></span>
              <span className="dropzone__title">Drop images or videos here</span>
              <span className="dropzone__hint">
                or click to browse · JPEG, PNG, GIF, WebP, MP4 or WebM
              </span>
              <input
                id="images"
                name="media[]"
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp,video/mp4,video/webm"
                multiple
                ref={fileInput}
                onChange={(event) => addFiles(event.target.files)}
              />
            </label>

            {previews.length > 0 && (
              <div className="dropzone__files thumb-grid">
                {previews.map((preview, index) => (
                  <figure className="thumb" key={preview.url}>
                    <button
                      type="button"
                      className="thumb__remove"
                      onClick={() => removeFile(index)}
                      disabled={uploading}
                      aria-label={`Remove ${preview.file.name}`}
                      title="Remove from selection"
                    >
                      ×
                    </button>
                    {preview.file.type.startsWith("video/")
                      ? <video src={preview.url} muted preload="metadata" />
                      : <img src={preview.url} alt="" />}
                    <figcaption>
                      <strong>{preview.file.name}</strong>
                      <span>{formatFileSize(preview.file.size)}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="actions">
              <button className="btn" type="submit" disabled={uploading}>
                <Icon name="upload" />{" "}
                <span>
                  {uploading
                    ? "Uploading…"
                    : files.length > 1
                      ? `Upload ${files.length} files`
                      : "Upload to gallery"}
                </span>
              </button>
              {files.length > 0 && (
                <button className="btn btn--ghost" type="button" onClick={clearFiles} disabled={uploading}>
                  Clear selection
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="panel__head">
            <div>
              <h2>Add by URL</h2>
              <p className="panel__sub">
                Only the link and its details are stored — no file is uploaded.
              </p>
            </div>
          </div>

          <form className="form-stack" onSubmit={handleAddUrl}>
            <div className="field">
              <label htmlFor="image-url">Image URL</label>
              <input
                id="image-url"
                name="url"
                type="url"
                maxLength={1000}
                placeholder="https://example.com/photo.jpg"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="url-title">Title</label>
              <input
                id="url-title"
                name="title"
                type="text"
                maxLength={255}
                placeholder="Shown on the public gallery"
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="url-alt">Alt text</label>
                <input
                  id="url-alt"
                  name="alt_text"
                  type="text"
                  maxLength={255}
                  placeholder="Describe the image"
                />
              </div>
              <div className="field">
                <label htmlFor="url-category">Section</label>
                <select id="url-category" name="category" defaultValue="other">
                  {categories.map((category) => (
                    <option key={category.key} value={category.key}>{category.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="actions">
              <button className="btn btn--ghost" type="submit">Add URL</button>
            </div>
          </form>
        </section>
      </div>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Your photos</h2>
            <p className="panel__sub">Hide a photo to keep it without showing it on the site.</p>
          </div>
        </div>

        {images.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state__icon"><Icon name="image" /></span>
            <h3>No photos yet</h3>
            <p>Upload your first photo above, or add one with a URL.</p>
          </div>
        ) : (
          categories.map((category) => {
            const groupImages = images.filter((image) => image.category === category.key);
            const pageCount = Math.max(1, Math.ceil(groupImages.length / PAGE_SIZE));
            const page = Math.min(pageByCategory[category.key] || 1, pageCount);
            const visibleImages = groupImages.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

            return (
              <div className="photo-group" key={category.key}>
                <div className="photo-group__head">
                  <div>
                    <h3>
                      {category.label} <span className="photo-group__count">{groupImages.length}</span>
                    </h3>
                    <p>{category.description}</p>
                  </div>
                </div>

                {groupImages.length === 0 ? (
                  <p className="photo-group__empty">
                    Nothing in this section yet. Choose “{category.label}” when you upload above.
                  </p>
                ) : (
                  <div className={`photo-grid${category.key === "mobile" ? " photo-grid--mobile" : ""}`}>
                    {visibleImages.map((image) => (
                      <article
                        key={image.id}
                        className={`photo-card${image.isVisible ? "" : " photo-card--hidden"}${
                          category.key === "mobile" ? " photo-card--mobile" : ""
                        }`}
                      >
                        <div className="photo-card__media">
                          <a href={image.src} target="_blank" rel="noreferrer" title="Open full media">
                          {image.mimeType?.startsWith("video/")
                            ? <video src={image.src} controls preload="metadata" />
                            : <img src={image.src} alt="" loading="lazy" referrerPolicy="no-referrer" />}
                          </a>
                          {!image.isVisible && (
                            <span className="photo-card__badge is-hidden">Hidden</span>
                          )}
                          <span className="photo-card__kind">{category.label}</span>
                        </div>

                        <div className="photo-card__body">
                          <h3 className="photo-card__title">{image.title || image.name}</h3>
                          <p className="photo-card__meta">
                            <span title={image.name}>{truncate(image.name, 34)}</span>
                            <span>·</span>
                            <span>{formatFileSize(image.fileSize)}</span>
                            {image.url !== "" && (
                              <>
                                <span>·</span>
                                <span>Linked URL</span>
                              </>
                            )}
                          </p>

                          <div className="photo-card__actions">
                            <button
                              type="button"
                              className={`editor-toggle${editId === image.id ? " is-open" : ""}`}
                              onClick={() => setEditId(editId === image.id ? null : image.id)}
                              aria-expanded={editId === image.id}
                              aria-controls={`editor-${image.id}`}
                            >
                              <span>Edit details</span>
                            </button>
                            <button
                              className="btn btn--danger btn--small"
                              type="button"
                              onClick={() => handleDelete(image)}
                              disabled={busyId === image.id}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {pageCount > 1 && (
                  <nav className="gallery-pager" aria-label={`${category.label} pages`}>
                    <span className="gallery-pager__info">Page {page} of {pageCount}</span>

                    <button
                      type="button"
                      className="gallery-pager__btn"
                      onClick={(event) => goToPage(event, category.key, page - 1)}
                      disabled={page === 1}
                      aria-label="Previous page"
                    >
                      <Icon name="chevronLeft" />
                    </button>

                    {pageWindow(page, pageCount).map((entry) =>
                      typeof entry === "string" ? (
                        <span className="gallery-pager__gap" key={entry} aria-hidden="true">…</span>
                      ) : (
                        <button
                          key={entry}
                          type="button"
                          className={`gallery-pager__btn${entry === page ? " is-active" : ""}`}
                          onClick={(event) => goToPage(event, category.key, entry)}
                          aria-current={entry === page ? "page" : undefined}
                        >
                          {entry}
                        </button>
                      ),
                    )}

                    <button
                      type="button"
                      className="gallery-pager__btn"
                      onClick={(event) => goToPage(event, category.key, page + 1)}
                      disabled={page === pageCount}
                      aria-label="Next page"
                    >
                      <Icon name="chevronRight" />
                    </button>
                  </nav>
                )}
              </div>
            );
          })
        )}
      </section>

      {editImage && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEditor();
          }}
        >
          <div
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-details-title"
          >
            <div className="admin-modal__head">
              <div>
                <h3 id="edit-details-title">Edit details</h3>
                <p className="admin-modal__sub">{truncate(editImage.name, 48)}</p>
              </div>
              <button
                type="button"
                className="admin-modal__close"
                onClick={closeEditor}
                aria-label="Close"
                title="Close"
              >
                ×
              </button>
            </div>

            <form
              id={`editor-${editImage.id}`}
              className="form-stack photo-editor"
              onSubmit={(event) => handleUpdate(event, editImage)}
            >
              <div className="field">
                <label htmlFor={`title-${editImage.id}`}>Title</label>
                <input
                  id={`title-${editImage.id}`}
                  name="title"
                  type="text"
                  maxLength={255}
                  defaultValue={editImage.title}
                  placeholder={editImage.name}
                />
              </div>

              <div className="field">
                <label htmlFor={`alt-${editImage.id}`}>Alt text</label>
                <input
                  id={`alt-${editImage.id}`}
                  name="alt_text"
                  type="text"
                  maxLength={255}
                  defaultValue={editImage.altText}
                />
              </div>

              <div className="field">
                <label htmlFor={`url-${editImage.id}`}>
                  Image URL <span className="label-hint">(empty = uploaded file)</span>
                </label>
                <input
                  id={`url-${editImage.id}`}
                  name="url"
                  type="url"
                  maxLength={1000}
                  defaultValue={editImage.url}
                  placeholder="https://example.com/photo.jpg"
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor={`category-${editImage.id}`}>Section</label>
                  <select id={`category-${editImage.id}`} name="category" defaultValue={editImage.category}>
                    {categories.map((option) => (
                      <option key={option.key} value={option.key}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor={`sort-${editImage.id}`}>Sort order</label>
                  <input
                    id={`sort-${editImage.id}`}
                    name="sort_order"
                    type="number"
                    step="1"
                    defaultValue={editImage.sortOrder}
                  />
                </div>
              </div>

              <label className="switch" htmlFor={`visible-${editImage.id}`}>
                <input
                  id={`visible-${editImage.id}`}
                  name="is_visible"
                  type="checkbox"
                  defaultChecked={editImage.isVisible}
                />
                <span className="switch__track" aria-hidden="true"></span>
                <span>Show on website</span>
              </label>

              <div className="actions">
                <button className="btn" type="submit" disabled={busyId === editImage.id}>
                  {busyId === editImage.id ? "Saving…" : "Save changes"}
                </button>
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={closeEditor}
                  disabled={busyId === editImage.id}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
