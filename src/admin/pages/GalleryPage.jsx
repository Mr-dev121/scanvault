import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "../AdminIcons.jsx";
import { adminApi } from "../adminApi.js";
import { formatFileSize, truncate } from "../adminUtils.js";
import Flash, { FlashStack } from "../Flash.jsx";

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

  const categories = data?.categories ?? [];
  const images = data?.images ?? [];
  const summary = data?.summary ?? { total: 0, visible: 0 };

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
      await load();
    } catch (error) {
      showFlash("error", error.message || "The image details could not be saved.");
    } finally {
      setBusyId(null);
    }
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
            {categories.map((category) => `${category.count} ${category.label.toLowerCase()}`).join(" · ")}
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
                {previews.map((preview) => (
                  <figure className="thumb" key={preview.url}>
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
                    {groupImages.map((image) => (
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
                            <details className="editor">
                              <summary>Edit details</summary>
                              <form className="form-stack" onSubmit={(event) => handleUpdate(event, image)}>
                                <div className="field">
                                  <label htmlFor={`title-${image.id}`}>Title</label>
                                  <input
                                    id={`title-${image.id}`}
                                    name="title"
                                    type="text"
                                    maxLength={255}
                                    defaultValue={image.title}
                                    placeholder={image.name}
                                  />
                                </div>

                                <div className="field">
                                  <label htmlFor={`alt-${image.id}`}>Alt text</label>
                                  <input
                                    id={`alt-${image.id}`}
                                    name="alt_text"
                                    type="text"
                                    maxLength={255}
                                    defaultValue={image.altText}
                                  />
                                </div>

                                <div className="field">
                                  <label htmlFor={`url-${image.id}`}>
                                    Image URL <span className="label-hint">(leave empty to use the uploaded file)</span>
                                  </label>
                                  <input
                                    id={`url-${image.id}`}
                                    name="url"
                                    type="url"
                                    maxLength={1000}
                                    defaultValue={image.url}
                                    placeholder="https://example.com/photo.jpg"
                                  />
                                </div>

                                <div className="field-row">
                                  <div className="field">
                                    <label htmlFor={`category-${image.id}`}>Section</label>
                                    <select id={`category-${image.id}`} name="category" defaultValue={image.category}>
                                      {categories.map((option) => (
                                        <option key={option.key} value={option.key}>{option.label}</option>
                                      ))}
                                    </select>
                                  </div>
                                  <div className="field">
                                    <label htmlFor={`sort-${image.id}`}>Sort order</label>
                                    <input
                                      id={`sort-${image.id}`}
                                      name="sort_order"
                                      type="number"
                                      step="1"
                                      defaultValue={image.sortOrder}
                                    />
                                  </div>
                                </div>

                                <label className="switch" htmlFor={`visible-${image.id}`}>
                                  <input
                                    id={`visible-${image.id}`}
                                    name="is_visible"
                                    type="checkbox"
                                    defaultChecked={image.isVisible}
                                  />
                                  <span className="switch__track" aria-hidden="true"></span>
                                  <span>Show on website</span>
                                </label>

                                <div className="actions">
                                  <button className="btn btn--small" type="submit" disabled={busyId === image.id}>
                                    Save changes
                                  </button>
                                </div>
                              </form>
                            </details>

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
              </div>
            );
          })
        )}
      </section>
    </>
  );
}
