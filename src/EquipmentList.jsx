import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const equipmentUrl = '/api/equipment-items';

export default function EquipmentList() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadEquipment() {
      try {
        const response = await fetch(equipmentUrl, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load equipment (HTTP ${response.status}).`);
        }

        setItems(await response.json());
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(
            error instanceof TypeError
              ? 'Could not reach the Equipment Inventory API.'
              : error.message,
          );
        }
      }
    }

    loadEquipment();

    return () => controller.abort();
  }, []);

  return (
    <>
      <h1 className="mb-3">Inventory</h1>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!error && items === null && <p role="status">Loading equipment…</p>}
      {items?.length === 0 && <p>No equipment has been added yet.</p>}

      {items?.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Quantity</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.equipmentId}>
                  <th scope="row">
  <Link to={`/equipment/${item.equipmentId}`}>{item.name}</Link>
</th>
                  <td>{item.quantity}</td>
                  <td>{item.isAvailable ? 'Available' : 'Unavailable'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}