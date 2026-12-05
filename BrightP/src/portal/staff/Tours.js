import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, Map as MapIcon, MessageSquare, Pencil, Plus, Star, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';
import { Card, Empty, ErrorState, Select, Skeleton, Tabs, fmtDateTime, useAsync } from '../ui';
import StaffShell from './StaffShell';
import TourDrawer from './TourDrawer';
import WebsiteCatalogueCard, { CatalogueDeleteButton, catalogueGridStyle } from './WebsiteCatalogueCard';

// Tours appear on the public website (Tours list, home page, tour pages).
const WEBSITE = 'https://brightwingstravel.com';
const tourLink = (id) => `${WEBSITE}/packages/${encodeURIComponent(id)}`;
const PAGE = 15;
const DESTINATIONS = ['Dubai', 'Rajasthan', 'Thailand'];
const locationKey = (location) => location.trim().toLowerCase();

function fetchCatalogue(limit, offset, location = '') {
  const query = new URLSearchParams({ catalog: 'true', limit, offset });
  if (location) query.set('location', location);
  return api.get(`/admin/tours/items?${query}`);
}

async function loadCatalogue(offset, location) {
  const data = await fetchCatalogue(PAGE, offset, location);
  if (!location || Array.isArray(data.locations)) return data;

  // Older API deployments ignore the location parameter and omit the locations list.
  const batchSize = 100;
  const first = await fetchCatalogue(batchSize, 0);
  const tours = [...first.items];
  for (let start = batchSize; start < first.total; start += batchSize) {
    const page = await fetchCatalogue(batchSize, start);
    tours.push(...page.items);
  }
  const matches = tours.filter((tour) => locationKey(tour.location || '') === locationKey(location));
  return {
    ...first,
    locations: tours.map((tour) => tour.location).filter(Boolean),
    items: matches.slice(offset, offset + PAGE),
    total: matches.length,
    limit: PAGE,
    offset,
  };
}

/** "Showing 16–30 of 42" with previous / next buttons. */
function Pager({ offset, total, onChange }) {
  if (total <= PAGE) return null;
  return (
    <div className="pt-row between" style={{ marginTop: 18, gap: 12, flexWrap: 'wrap' }}>
      <span className="pt-tiny">Showing {offset + 1}–{Math.min(offset + PAGE, total)} of {total}</span>
      <div className="pt-row" style={{ gap: 8 }}>
        <button type="button" className="pt-btn ghost sm" disabled={offset === 0} onClick={() => onChange(Math.max(0, offset - PAGE))}><ChevronLeft size={15} /> Previous</button>
        <button type="button" className="pt-btn ghost sm" disabled={offset + PAGE >= total} onClick={() => onChange(offset + PAGE)}>Next <ChevronRight size={15} /></button>
      </div>
    </div>
  );
}

const Stars = ({ n }) => <span style={{ color: '#f7921e', whiteSpace: 'nowrap' }}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={13} fill={i <= n ? '#f7921e' : 'none'} />)}</span>;

/** Admin: create and edit the website's tours, approve visitors' reviews. */
export default function Tours() {
  const [tab, setTab] = useState('tours');
  const [offset, setOffset] = useState(0);
  const [location, setLocation] = useState('');
  const [revision, setRevision] = useState(0);
  const refreshCatalogue = () => setRevision((current) => current + 1);
  const list = useAsync(() => loadCatalogue(offset, location), [offset, location, revision]);
  const pickLocation = (value) => {
    setLocation(value);
    setOffset(0);
  };
  const locations = list.data?.locations || list.data?.items.map((tour) => tour.location) || [];
  const locationOptions = new Map();
  for (const name of [...DESTINATIONS, ...locations, location]) {
    const key = locationKey(name || '');
    if (key && !locationOptions.has(key)) locationOptions.set(key, name.trim());
  }
  const [edit, setEdit] = useState(undefined); // undefined = closed, null = new, object = editing
  const pending = list.data?.pending_reviews || 0;
  const total = list.data?.total;
  useEffect(() => {
    if (!list.loading && !list.error && total !== undefined && offset > 0 && offset >= total) {
      setOffset(Math.floor(Math.max(0, total - 1) / PAGE) * PAGE);
    }
  }, [list.loading, list.error, total, offset]);

  const [updating, setUpdating] = useState(null);
  const togglePublished = async (tour) => {
    setUpdating(tour.id);
    try {
      await api.patch(`/admin/tours/items/${tour.id}/publication`, { is_published: !tour.is_published });
      refreshCatalogue();
    } catch (error) {
      toast.error(error.message || 'Could not update');
    } finally {
      setUpdating(null);
    }
  };

  return (
    <StaffShell active="tours" title="Tours" sub="Manage the individual experiences and holiday packages published on the website."
      actions={tab === 'tours' && (
        <button type="button" className="pt-btn" onClick={() => setEdit(null)}><Plus size={17} /> New tour</button>
      )}>
      <div style={{ marginBottom: 18 }}>
        <Tabs value={tab} onChange={setTab} tabs={[['tours', 'Tours'], ['reviews', pending ? `Reviews (${pending} waiting)` : 'Reviews']]} />
      </div>
      {tab === 'tours' && (
        <div style={{ maxWidth: 168, marginBottom: 18 }}>
          <label className="pt-field">
            <span className="pt-label">Location</span>
            <Select style={{ minHeight: 36, borderRadius: 9 }} value={location} onChange={(event) => pickLocation(event.target.value)} disabled={list.loading}>
              <option value="">All locations</option>
              {[...locationOptions].sort(([a], [b]) => a.localeCompare(b)).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </Select>
          </label>
        </div>
      )}
      {tab === 'reviews' ? <Reviews onChange={refreshCatalogue} /> : list.loading ? <Skeleton h={220} /> : list.error ? <ErrorState onRetry={list.reload} /> : !list.data.items.length ? (
        location ? (
          <Card><Empty icon={MapIcon} title={`No tours in ${locationOptions.get(location)}`} action={<button type="button" className="pt-btn ghost" onClick={() => pickLocation('')}>Show all locations</button>} /></Card>
        ) : <Card><Empty icon={MapIcon} title="No tours yet" action={<button type="button" className="pt-btn" onClick={() => setEdit(null)}>Add the first tour</button>}>Create an individual experience or holiday package with photos and travel details.</Empty></Card>
      ) : (
        <>
          <div style={catalogueGridStyle}>
            {list.data.items.map((t) => (
              <WebsiteCatalogueCard key={t.id} image={t.card_image} title={t.title} published={t.is_published} featured={t.is_featured}
                details={[t.package_type === 'holiday' ? 'Holiday package' : 'Individual package', t.location, t.city, t.duration].filter(Boolean).join(' · ')}>
                <button type="button" className="pt-btn ghost sm" onClick={() => setEdit(t)}><Pencil size={14} /> Edit</button>
                <button type="button" className="pt-btn ghost sm" disabled={updating !== null} onClick={() => togglePublished(t)}>{t.is_published ? 'Hide' : 'Publish'}</button>
                {t.is_published && <a className="pt-btn ghost sm" href={tourLink(t.id)} target="_blank" rel="noreferrer"><ExternalLink size={14} /> View</a>}
                <CatalogueDeleteButton endpoint={`/admin/tours/items/${t.id}`} title={t.title} itemType="tour" onDeleted={refreshCatalogue} />
              </WebsiteCatalogueCard>
            ))}
          </div>
          <Pager offset={offset} total={list.data.total} onChange={setOffset} />
        </>
      )}
      {edit !== undefined && <TourDrawer tour={edit} onClose={() => setEdit(undefined)} onSaved={() => { setEdit(undefined); if (edit || offset === 0) refreshCatalogue(); else setOffset(0); }} />}
    </StaffShell>
  );
}

function Reviews({ onChange }) {
  const [status, setStatus] = useState('pending');
  const [offset, setOffset] = useState(0);
  const { data, loading, error, reload } = useAsync(() => api.get(`/admin/tours/reviews?status=${status}&limit=${PAGE}&offset=${offset}`), [status, offset]);
  const pick = (s) => { setStatus(s); setOffset(0); };
  const review = async (r, next) => {
    try {
      await api.put(`/admin/tours/reviews/${r.id}`, { status: next });
      toast.success(next === 'approved' ? 'Review approved. It is now on the website.' : 'Review rejected');
      reload(); onChange();
    } catch (e) { toast.error(e.message || 'Could not update'); }
  };
  return (
    <div className="pt-stack">
      <Tabs value={status} onChange={pick} tabs={[['pending', 'Waiting'], ['approved', 'Approved'], ['rejected', 'Rejected']]} />
      {loading && !data ? <Skeleton h={160} /> : error ? <ErrorState onRetry={reload} /> : !data.items.length ? (
        <Card><Empty icon={MessageSquare} title={status === 'pending' ? 'No reviews waiting' : `No ${status} reviews`}>New reviews from the website appear here for approval.</Empty></Card>
      ) : (
        <>
          {data.items.map((r) => (
            <Card key={r.id}>
              <div className="pt-row between top" style={{ gap: 12, flexWrap: 'wrap' }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <strong style={{ color: 'var(--pt-navy)' }}>{r.name}</strong> {r.email && <span className="pt-tiny">{r.email}</span>} <Stars n={r.rating} />
                  <div className="pt-tiny" style={{ marginTop: 2 }}>On <a href={tourLink(r.tour_slug)} target="_blank" rel="noreferrer">{r.tour_title}</a> · {fmtDateTime(r.created_at)}</div>
                  <p style={{ margin: '10px 0 0', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{r.message}</p>
                </div>
                <div className="pt-row" style={{ gap: 8 }}>
                  {r.status !== 'approved' && <button type="button" className="pt-btn sm" onClick={() => review(r, 'approved')}><Check size={15} /> Approve</button>}
                  {r.status !== 'rejected' && <button type="button" className="pt-btn ghost sm" onClick={() => review(r, 'rejected')}><X size={15} /> Reject</button>}
                </div>
              </div>
            </Card>
          ))}
          <Pager offset={offset} total={data.total} onChange={setOffset} />
        </>
      )}
    </div>
  );
}

