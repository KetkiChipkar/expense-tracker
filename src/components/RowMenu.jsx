import { useEffect, useRef, useState } from 'react';
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';

// The "⋮" menu at the end of each transaction row
export default function RowMenu({ label, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const choose = (action) => () => {
    setOpen(false);
    action();
  };

  return (
    <div className="row-menu" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        aria-label={`Actions for ${label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <EllipsisVertical size={18} aria-hidden="true" />
      </button>

      {open && (
        <div className="menu" role="menu">
          <button type="button" role="menuitem" onClick={choose(onEdit)}>
            <Pencil size={15} aria-hidden="true" /> Edit
          </button>
          <button type="button" role="menuitem" className="danger" onClick={choose(onDelete)}>
            <Trash2 size={15} aria-hidden="true" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
