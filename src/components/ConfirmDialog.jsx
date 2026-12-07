import { TriangleAlert } from 'lucide-react';
import Modal from './Modal';

export default function ConfirmDialog({ title, message, confirmLabel = 'Delete', onConfirm, onCancel }) {
  return (
    <Modal label={title} onClose={onCancel}>
      <div className="confirm">
        <span className="confirm-icon" aria-hidden="true">
          <TriangleAlert size={24} />
        </span>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="form-actions">
          <button type="button" className="btn" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button type="button" className="btn danger-solid" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
