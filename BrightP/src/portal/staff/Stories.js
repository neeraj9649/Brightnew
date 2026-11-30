import React, { useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';
import { Empty, ErrorState, Field, Input, Modal, ModalHead, Skeleton, useAsync } from '../ui';
import StaffShell from './StaffShell';
import { ImagePick } from './Blog';
import { catalogueGridStyle } from './WebsiteCatalogueCard';

const endpoint = '/admin/stories';
const blank = { title: '', location: '', thumbnail: '', description: '', show_on_home: false };

function StoryEditor({ story, locations, onClose, onSaved }) {
  const [form, setForm] = useState(story || blank);
  const [videoLinks, setVideoLinks] = useState(story?.videos.join('\n') || '');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const close = () => { if (!busy && !uploading) onClose(); };

  async function save(event) {
    event.preventDefault();
    if (busy || uploading) return;
    if (!form.thumbnail) {
      toast.error('Upload a portrait thumbnail.');
      return;
    }
    const videos = videoLinks.split('\n').map((line) => line.trim()).filter(Boolean);
    setBusy(true);
    try {
      const payload = { ...form, videos };
      if (story) await api.put(`${endpoint}/${story.id}`, payload);
      else await api.post(endpoint, payload);
      toast.success('Story saved');
      onSaved();
    } catch (error) {
      toast.error(error.message || 'Could not save the story');
    } finally {
      setBusy(false);
    }
  }

  const title = story ? 'Edit story' : 'New story';
  return <Modal open side onClose={close} label={title}>
    <ModalHead title={title} onClose={close} />
    <form onSubmit={save} className="pt-stack" style={{ gap: 16, padding: 20 }}>
      <Field label="Location">
        <select className="pt-input" required value={form.location} onChange={(event) => set('location', event.target.value)}>
          <option value="">Choose a location</option>
          {locations.map((location) => <option key={location}>{location}</option>)}
        </select>
      </Field>
      <Field label="Title"><Input required maxLength={160} value={form.title} onChange={(event) => set('title', event.target.value)} /></Field>
      <Field label="Portrait thumbnail" hint="Choose an image taller than it is wide.">
        <ImagePick portrait label="thumbnail" value={form.thumbnail} onChange={(url) => set('thumbnail', url)} onUploadChange={setUploading} />
      </Field>
      <Field label="Videos" optional hint="Enter one direct HTTPS video file URL per line, up to 10.">
        <textarea className="pt-input" rows={3} value={videoLinks} onChange={(event) => setVideoLinks(event.target.value)} />
      </Field>
      <Field label="Description">
        <textarea className="pt-input" required rows={7} maxLength={12000} value={form.description} onChange={(event) => set('description', event.target.value)} />
      </Field>
      <label className="pt-row" style={{ gap: 8 }}>
        <input type="checkbox" checked={form.show_on_home} onChange={(event) => set('show_on_home', event.target.checked)} />
        Show on homepage
      </label>
      <p className="pt-small">Saved stories appear on their matching location pages.</p>
      <button type="submit" className="pt-btn" disabled={busy || uploading}>{busy ? 'Saving…' : uploading ? 'Uploading…' : 'Save story'}</button>
    </form>
  </Modal>;
}

export default function Stories() {
  const list = useAsync(() => api.get(endpoint), []);
  const locations = useAsync(() => api.get(`${endpoint}/locations`), []);
  const [editing, setEditing] = useState(undefined);

  return <StaffShell active="stories" title="Traveller Stories"
    actions={<button type="button" className="pt-btn" disabled={!locations.data} onClick={() => setEditing(null)}><Plus size={17} /> New story</button>}>
    {(list.loading || locations.loading) && <Skeleton />}
    {list.error && <ErrorState title="Could not load stories" onRetry={list.reload}>{list.error.message}</ErrorState>}
    {locations.error && <ErrorState title="Could not load story locations" onRetry={locations.reload}>{locations.error.message}</ErrorState>}
    {list.data?.length === 0 && <Empty title="No stories yet" />}
    <div style={catalogueGridStyle}>
      {list.data?.map((story) => <article key={story.id} className="pt-card pt-row" style={{ gap: 14, minWidth: 0 }}>
        <img src={story.thumbnail} alt="" loading="lazy" style={{ width: 76, aspectRatio: '3 / 4', objectFit: 'cover', borderRadius: 8 }} />
        <div style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
          <h3>{story.title}</h3>
          <p>{story.location}{story.show_on_home ? ' · On homepage' : ''}</p>
          <button type="button" className="pt-btn ghost sm" disabled={!locations.data} onClick={() => setEditing(story)}><Pencil size={14} /> Edit</button>
        </div>
      </article>)}
    </div>
    {editing !== undefined && <StoryEditor story={editing} locations={locations.data}
      onClose={() => setEditing(undefined)} onSaved={() => { setEditing(undefined); list.reload(); }} />}
  </StaffShell>;
}
