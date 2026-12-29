import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { uploadEventImage, removeEventImage, eventImageUrl } from "./eventImages.js";

const emptyForm = {
  title: "",
  description: "",
  location: "",
  starts_at: "",
  status: "planned",
  published: false,
};

function toDateTimeLocal(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function fromDateTimeLocal(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

export default function EventsManager({ onNotify }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState(emptyForm);
  const [createImageFile, setCreateImageFile] = useState(null);
  const [createSaving, setCreateSaving] = useState(false);
  const [createError, setCreateError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [editImageFile, setEditImageFile] = useState(null);
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");
  const [busyIds, setBusyIds] = useState([]);

  async function loadEvents() {
    setLoading(true);
    setError("");
    try {
      const { data, error: queryError } = await supabase
        .from("events")
        .select("*")
        .order("starts_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });
      if (queryError) throw queryError;
      setEvents(data || []);
    } catch (err) {
      setError(err.message || "Could not load events.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadEvents(); }, []);

  function startEdit(event) {
    setEditingId(event.id);
    setEditForm({
      title: event.title || "",
      description: event.description || "",
      location: event.location || "",
      starts_at: toDateTimeLocal(event.starts_at),
      status: event.status || "planned",
      published: !!event.published,
    });
    setEditImageFile(null);
    setEditError("");
  }

  async function createEvent(e) {
    e.preventDefault();
    if (createSaving) return;
    setCreateSaving(true);
    setCreateError("");
    let uploadedPath = null;
    try {
      const title = createForm.title.trim();
      if (!title) throw new Error("Please enter an event title.");
      const payload = {
        title,
        description: createForm.description,
        location: createForm.location.trim(),
        starts_at: fromDateTimeLocal(createForm.starts_at),
        status: createForm.status,
        published: !!createForm.published,
      };
      if (createImageFile) {
        uploadedPath = await uploadEventImage(createImageFile);
        payload.image_url = uploadedPath;
      }
      const { data, error: insertError } = await supabase
        .from("events")
        .insert(payload)
        .select("*")
        .single();
      if (insertError) throw insertError;
      uploadedPath = null;
      setEvents((current) => [data, ...current]);
      setCreateForm(emptyForm);
      setCreateImageFile(null);
      setShowCreate(false);
      onNotify({ type: "success", message: `Event "${data.title}" created.` });
    } catch (err) {
      if (uploadedPath) {
        try { await removeEventImage(uploadedPath); } catch { /* cleanup best effort */ }
      }
      setCreateError(err.message || "Could not create this event.");
    } finally {
      setCreateSaving(false);
    }
  }

  async function saveEdit(e) {
    e.preventDefault();
    if (editingId == null || editSaving) return;
    setEditSaving(true);
    setEditError("");
    let uploadedPath = null;
    try {
      const original = events.find((item) => item.id === editingId);
      if (!original) throw new Error("Event not found. Reload events.");
      const title = editForm.title.trim();
      if (!title) throw new Error("Please enter an event title.");
      const payload = {
        title,
        description: editForm.description,
        location: editForm.location.trim(),
        starts_at: fromDateTimeLocal(editForm.starts_at),
        status: editForm.status,
        published: !!editForm.published,
        updated_at: new Date().toISOString(),
      };
      if (editImageFile) {
        uploadedPath = await uploadEventImage(editImageFile);
        payload.image_url = uploadedPath;
      }
      const { data, error: updateError } = await supabase
        .from("events")
        .update(payload)
        .eq("id", editingId)
        .select("*")
        .single();
      if (updateError) throw updateError;
      setEvents((current) => current.map((item) => (item.id === data.id ? data : item)));
      setEditingId(null);
      setEditForm(emptyForm);
      setEditImageFile(null);
      onNotify({ type: "success", message: `Saved "${data.title}".` });
      if (uploadedPath && original.image_url && String(original.image_url).startsWith("events/")) {
        try { await removeEventImage(original.image_url); } catch { /* old image cleanup best effort */ }
      }
    } catch (err) {
      if (uploadedPath) {
        try { await removeEventImage(uploadedPath); } catch { /* cleanup best effort */ }
      }
      setEditError(err.message || "Could not save this event.");
    } finally {
      setEditSaving(false);
    }
  }

  async function togglePublished(event) {
    if (busyIds.includes(event.id)) return;
    setBusyIds((current) => [...current, event.id]);
    try {
      const { data, error: updateError } = await supabase
        .from("events")
        .update({ published: !event.published, updated_at: new Date().toISOString() })
        .eq("id", event.id)
        .select("*")
        .single();
      if (updateError) throw updateError;
      setEvents((current) => current.map((item) => (item.id === data.id ? data : item)));
      onNotify({ type: "success", message: data.published ? `"${data.title}" published.` : `"${data.title}" unpublished.` });
    } catch (err) {
      onNotify({ type: "error", message: err.message || "Could not update publish status." });
    } finally {
      setBusyIds((current) => current.filter((id) => id !== event.id));
    }
  }

  async function deleteEvent(event) {
    if (busyIds.includes(event.id)) return;
    const confirmed = window.confirm(`Delete "${event.title || "Untitled event"}"? This cannot be undone.`);
    if (!confirmed) return;
    setBusyIds((current) => [...current, event.id]);
    try {
      const { error: deleteError } = await supabase.from("events").delete().eq("id", event.id);
      if (deleteError) throw deleteError;
      setEvents((current) => current.filter((item) => item.id !== event.id));
      if (editingId === event.id) { setEditingId(null); setEditForm(emptyForm); }
      onNotify({ type: "success", message: `Deleted "${event.title || "Untitled event"}".` });
      if (event.image_url && String(event.image_url).startsWith("events/")) {
        try { await removeEventImage(event.image_url); } catch { /* image cleanup best effort */ }
      }
    } catch (err) {
      onNotify({ type: "error", message: err.message || "Could not delete this event." });
    } finally {
      setBusyIds((current) => current.filter((id) => id !== event.id));
    }
  }

  return (
    <section className="admin-products">
      <h2>Events</h2>
      <p>Create, edit, publish and remove Flenzo events.</p>

      <button className="admin-edit-button" type="button" onClick={() => { setShowCreate((v) => !v); setCreateError(""); }}>
        {showCreate ? "CANCEL NEW EVENT" : "+ CREATE EVENT"}
      </button>

      {showCreate && (
        <form className="admin-product-editor" onSubmit={createEvent}>
          <h3>Create event</h3>
          <label>Title<input value={createForm.title} onChange={(e) => setCreateForm((c) => ({ ...c, title: e.target.value }))} required /></label>
          <label>Description<textarea rows={4} value={createForm.description} onChange={(e) => setCreateForm((c) => ({ ...c, description: e.target.value }))} /></label>
          <label>Location<input value={createForm.location} onChange={(e) => setCreateForm((c) => ({ ...c, location: e.target.value }))} /></label>
          <label>Date & time (optional)<input type="datetime-local" value={createForm.starts_at} onChange={(e) => setCreateForm((c) => ({ ...c, starts_at: e.target.value }))} /></label>
          <label>Status
            <select value={createForm.status} onChange={(e) => setCreateForm((c) => ({ ...c, status: e.target.value }))}>
              <option value="planned">Planned</option>
              <option value="confirmed">Confirmed</option>
              <option value="past">Past</option>
            </select>
          </label>
          <label>Event image (optional)<input type="file" accept="image/*" onChange={(e) => setCreateImageFile(e.target.files?.[0] || null)} /></label>
          {createImageFile && <p role="status">Selected image: {createImageFile.name}</p>}
          <label className="admin-checkbox-row"><input type="checkbox" checked={createForm.published} onChange={(e) => setCreateForm((c) => ({ ...c, published: e.target.checked }))} /> Published</label>
          {createError && <p className="admin-error" role="alert">{createError}</p>}
          <button className="admin-submit" type="submit" disabled={createSaving}>{createSaving ? "CREATING..." : "CREATE EVENT"}</button>
        </form>
      )}

      {loading && <p role="status">Loading events...</p>}
      {error && <div><p className="admin-error" role="alert">{error}</p><button className="admin-logout" type="button" onClick={loadEvents}>TRY AGAIN</button></div>}
      {!loading && !error && events.length === 0 && <p>No events found.</p>}

      {!loading && !error && events.length > 0 && (
        <div className="admin-story-list">
          {events.map((event) => (
            <article className="admin-story-row" key={event.id}>
              {event.image_url ? (
                <img className="admin-story-image" src={eventImageUrl(event.image_url)} alt="" loading="lazy" />
              ) : (
                <div className="admin-story-image admin-story-image-empty">No image</div>
              )}
              <div className="admin-story-details">
                <strong>{event.title || "Untitled event"}</strong>
                <p>{event.location || "No location"} · {event.status} · {event.starts_at ? new Date(event.starts_at).toLocaleString() : "Date TBA"}</p>
                <span className={event.published ? "admin-story-status is-published" : "admin-story-status"}>
                  {event.published ? "PUBLISHED" : "UNPUBLISHED"}
                </span>
                <div className="admin-story-actions">
                  <button className="admin-edit-button" type="button" disabled={busyIds.includes(event.id)} onClick={() => togglePublished(event)}>
                    {busyIds.includes(event.id) ? "SAVING..." : event.published ? "UNPUBLISH" : "PUBLISH"}
                  </button>
                  <button className="admin-edit-button admin-story-delete-button" type="button" disabled={busyIds.includes(event.id)} onClick={() => deleteEvent(event)}>
                    {busyIds.includes(event.id) ? "DELETING..." : "DELETE EVENT"}
                  </button>
                </div>
                <button className="admin-edit-button" type="button" onClick={() => (editingId === event.id ? (setEditingId(null), setEditError("")) : startEdit(event))}>
                  {editingId === event.id ? "CANCEL EDIT" : "EDIT EVENT"}
                </button>

                {editingId === event.id && (
                  <form className="admin-story-edit-form" onSubmit={saveEdit}>
                    <label>Title<input value={editForm.title} onChange={(e) => setEditForm((c) => ({ ...c, title: e.target.value }))} required /></label>
                    <label>Description<textarea rows={4} value={editForm.description} onChange={(e) => setEditForm((c) => ({ ...c, description: e.target.value }))} /></label>
                    <label>Location<input value={editForm.location} onChange={(e) => setEditForm((c) => ({ ...c, location: e.target.value }))} /></label>
                    <label>Date & time (optional)<input type="datetime-local" value={editForm.starts_at} onChange={(e) => setEditForm((c) => ({ ...c, starts_at: e.target.value }))} /></label>
                    <label>Status
                      <select value={editForm.status} onChange={(e) => setEditForm((c) => ({ ...c, status: e.target.value }))}>
                        <option value="planned">Planned</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="past">Past</option>
                      </select>
                    </label>
                    <label>Replace image (optional)<input type="file" accept="image/*" onChange={(e) => setEditImageFile(e.target.files?.[0] || null)} /></label>
                    {editImageFile && <p role="status">Selected image: {editImageFile.name}</p>}
                    <label className="admin-checkbox-row"><input type="checkbox" checked={editForm.published} onChange={(e) => setEditForm((c) => ({ ...c, published: e.target.checked }))} /> Published</label>
                    {editError && <p className="admin-error" role="alert">{editError}</p>}
                    <button className="admin-submit" type="submit" disabled={editSaving}>{editSaving ? "SAVING..." : "SAVE EVENT"}</button>
                  </form>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
