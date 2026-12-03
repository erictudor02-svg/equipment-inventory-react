import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function EquipmentForm({ item }) {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const equipment = {
      name: fields.get('name').trim(),
      description: fields.get('description').trim(),
      quantity: Number(fields.get('quantity')),
      isAvailable: fields.has('isAvailable'),
    };

    if (!equipment.name || !equipment.description) {
      setError('Enter a name and description.');
      return;
    }

    setError('');
    setSaving(true);

    try {
      const response = await fetch(
        item ? `/api/equipment-items/${item.equipmentId}` : '/api/equipment-items',
        {
          method: item ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(equipment),
        },
      );

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.message || `Could not save equipment (HTTP ${response.status}).`);
      }

      navigate('/');
    } catch (error) {
      setError(error.message);
      setSaving(false);
    }
  }

  return (
    <>
      <h1>{item ? 'Edit Equipment' : 'Add Equipment'}</h1>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <fieldset disabled={saving}>
          <div className="mb-3">
            <label className="form-label" htmlFor="name">Name</label>
            <input className="form-control" id="name" name="name"
              defaultValue={item?.name ?? ''} required />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea className="form-control" id="description" name="description"
              defaultValue={item?.description ?? ''} required />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="quantity">Quantity</label>
            <input className="form-control" id="quantity" name="quantity"
              type="number" min="0" step="1" defaultValue={item?.quantity ?? 1} required />
          </div>

          <div className="form-check mb-3">
            <input className="form-check-input" id="isAvailable" name="isAvailable"
              type="checkbox" defaultChecked={item?.isAvailable ?? true} />
            <label className="form-check-label" htmlFor="isAvailable">Available</label>
          </div>

          <button className="btn btn-primary" type="submit">
            {saving ? 'Saving…' : 'Save Equipment'}
          </button>
          <Link className="btn btn-outline-secondary ms-2" to="/">Cancel</Link>
        </fieldset>
      </form>
    </>
  );
}