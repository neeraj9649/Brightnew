import React, { useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';
import { uploadStoryVideo } from '../../services/storage';
import { Empty, ErrorState, Field, Input, Modal, ModalHead, Skeleton, useAsync } from '../ui';
import StaffShell from './StaffShell';
import { ImagePick } from './Blog';
import { catalogueGridStyle } from './WebsiteCatalogueCard';

const endpoint = '/admin/stories';
const VIDEO_MAX_BYTES = 100_000_000;
const blank = { title: '', location: '', thumbnail: '', description: '', show_on_home: false };

function StoryEditor({ story, locations, onClose, onSaved }) {
  const [form, setForm] = useState(story || blank);
  const [video, setVideo] = useState(story?.videos?.[0] || '');
  const [videoFile, setVideoFile] = useState(null);
  const [videoError, setVideoError] = useState('');
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const close = () => { if (!busy && !uploading) onClose(); };

  function chooseVideo(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!/\.(mp4|webm)$/i.test(file.name)) {
      setVideoError('Choose an MP4 or WebM video.');
      return;
    }
    if (!file.size || file.size > VIDEO_MAX_BYTES) {
      setVideoError(file.size ? 'The video must be 100 MB or smaller.' : 'Choose a video that is not empty.');
      return;
    }
    setVideoError('');
    setVideoFile(file);
  }

  async function save(event) {
    event.preventDefault();
    if (busy || uploading || videoError) return;
    if (!form.thumbnail) {
      toast.error('Upload a portrait thumbnail.');
      return;
    }
    setBusy(true);
    try {
      let videoUrl = video;
      if (videoFile) {
        setUploadingVideo(true);
        const uploaded = await uploadStoryVideo(videoFile);
        videoUrl = uploaded.url;
        if (!videoUrl) throw new Error('The upload did not return a video URL.');
        setVideo(videoUrl);
        setVideoFile(null);
        setUploadingVideo(false);
      }
      const payload = { ...form, videos: videoUrl ? [videoUrl] : [] };
      if (story) await api.put(`${endpoint}/${story.id}`, payload);
      else await api.post(endpoint, payload);
      toast.success('Story saved');
      onSaved();
    } catch (error) {
      toast.error(error.message || 'Could not save the story');
    } finally {
      setBusy(false);
      setUploadingVideo(false);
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
      <Field label="Video" optional hint="One MP4 or WebM file, up to 100 MB. The portrait thumbnail is used as the video poster." error={videoError}>
        <Input type="file" aria-label="Story video" aria-invalid={Boolean(videoError)} accept=".mp4,.webm,video/mp4,video/webm" disabled={busy} onChange={chooseVideo} />
      </Field>
      {(videoFile || video || videoError) && <div className="pt-row" style={{ gap: 8 }}>
        {(videoFile || video) && <span className="pt-small">{videoFile?.name || 'Video attached'}</span>}
        <button type="button" className="pt-btn ghost sm" disabled={busy} onClick={() => {
          if (!videoError) {
            setVideo('');
            setVideoFile(null);
          }
          setVideoError('');
        }}>{videoError ? 'Dismiss error' : 'Remove video'}</button>
      </div>}
      <Field label="Description">
        <textarea className="pt-input" required rows={7} maxLength={12000} value={form.description} onChange={(event) => set('description', event.target.value)} />
      </Field>
      <label className="pt-row" style={{ gap: 8 }}>
        <input type="checkbox" checked={form.show_on_home} onChange={(event) => set('show_on_home', event.target.checked)} />
        Show on homepage
      </label>
      <p className="pt-small">Saved stories appear on their matching location pages.</p>
      <button type="submit" className="pt-btn" disabled={busy || uploading || Boolean(videoError)}>{uploadingVideo ? 'Uploading video…' : busy ? 'Saving…' : uploading ? 'Uploading thumbnail…' : 'Save story'}</button>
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
