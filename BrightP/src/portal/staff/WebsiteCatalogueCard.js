import React, { useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';
import { Badge, Card, Modal } from '../ui';

export const catalogueGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
  gap: 18,
};

export default function WebsiteCatalogueCard({ image, title, details, published, featured, children }) {
  return (
    <Card pad={false}>
      <div style={{ height: 150, position: 'relative', overflow: 'hidden', borderRadius: '16px 16px 0 0', background: 'var(--pt-paper)' }}>
        <img src={image} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <span style={{ position: 'absolute', right: 12, top: 12, display: 'flex', gap: 6 }}>
          {featured && <Badge tone="gold">Featured</Badge>}
          <Badge tone={published ? 'green' : ''}>{published ? 'Published' : 'Hidden'}</Badge>
        </span>
      </div>
      <div style={{ padding: 16 }}>
        <strong style={{ fontSize: 16, color: 'var(--pt-navy)' }}>{title}</strong>
        {details && <div className="pt-tiny" style={{ marginTop: 6 }}>{details}</div>}
        <div className="pt-row st-catalogue-actions">{children}</div>
      </div>
    </Card>
  );
}

export function CatalogueDeleteButton({ endpoint, title, itemType, onDeleted }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const trigger = useRef(null);
  const heading = itemType === 'tour' ? 'Delete tour?' : 'Delete service?';

  function cancel() {
    if (deleting) return;
    setConfirming(false);
    trigger.current?.focus();
  }

  async function remove() {
    if (deleting) return;

    setDeleting(true);
    try {
      await api.delete(endpoint);
      setConfirming(false);
      toast.success(itemType === 'tour' ? 'Tour deleted' : 'Service deleted');
      await onDeleted();
    } catch (error) {
      toast.error(error.message || `Could not delete this ${itemType}`);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <button ref={trigger} type="button" className="pt-btn danger sm st-catalogue-delete" aria-label={`Delete ${title}`}
        aria-haspopup="dialog" title="Delete" disabled={deleting} onClick={() => setConfirming(true)}>
        <Trash2 size={16} aria-hidden="true" />
      </button>
      <Modal open={confirming} onClose={cancel} label={heading}>
        <div className="pt-stack" style={{ gap: 16 }}>
          <h2 className="pt-h2">{heading}</h2>
          <p className="pt-sub" style={{ overflowWrap: 'anywhere' }}>
            Permanently delete <strong>{title}</strong>?
            {itemType === 'tour' && ' Its reviews will also be deleted.'}
          </p>
          <div className="pt-row" style={{ gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" className="pt-btn ghost sm" autoFocus disabled={deleting} onClick={cancel}>Cancel</button>
            <button type="button" className="pt-btn danger sm" disabled={deleting} onClick={remove}>
              {deleting ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
