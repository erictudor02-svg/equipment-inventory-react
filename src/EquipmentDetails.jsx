import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EquipmentForm from './EquipmentForm.jsx';

export default function EquipmentDetails({ editing = false }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadEquipment() {
      try {
        const response = await fetch(`/api/equipment-items/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Equipment item was not found.'
              : `Could not load equipment (HTTP ${response.status}).`,
          );
        }

        setItem(await response.json());
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(error.message);
        }
      }
    }

    loadEquipment();

    return () => controller.abort();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Delete "${item.name}" from inventory?`)) {
      return;
    }

    setDeleteError('');
    setDeleting(true);

    try {
      const response = await fetch(`/api/equipment-items/${item.equipmentId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Could not delete equipment (HTTP ${response.status}).`);
      }

      navigate('/');
    } catch (error) {
      setDeleteError(error.message);
      setDeleting(false);
    }
  }

  if (editing && item && !error) {
    return <EquipmentForm key={item.equipmentId} item={item} />;
  }

  return (
    <>
      <h1>{editing ? 'Edit Equipment' : 'Equipment Details'}</h1>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!error && !item && <p role="status">Loading equipment…</p>}

      {item && (
        <>
          <h2>{item.name}</h2>
          <dl>
            <dt>Description</dt>
            <dd>{item.description}</dd>
            <dt>Quantity</dt>
            <dd>{item.quantity}</dd>
            <dt>Status</dt>
            <dd>{item.isAvailable ? 'Available' : 'Unavailable'}</dd>
          </dl>
        </>
      )}

      {deleteError && (
        <div className="alert alert-danger" role="alert">{deleteError}</div>
      )}

      <div className="d-flex flex-wrap gap-2">
        <Link className="btn btn-outline-secondary" to="/">
          Back to Inventory
        </Link>

        {item && (
          <>
            <Link className="btn btn-primary" to={`/equipment/${item.equipmentId}/edit`}>
              Edit Equipment
            </Link>
            <button
              className="btn btn-outline-danger"
              type="button"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? 'Deleting…' : 'Delete Equipment'}
            </button>
          </>
        )}
      </div>
    </>
  );
}