import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import EquipmentList from './EquipmentList.jsx';
import EquipmentDetails from './EquipmentDetails.jsx';
import EquipmentForm from './EquipmentForm.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand navbar-dark bg-dark" aria-label="Main navigation">
        <div className="container flex-wrap">
          <NavLink className="navbar-brand" to="/">
            Equipment Inventory
          </NavLink>

          <div className="navbar-nav flex-row gap-3">
            <NavLink className="nav-link" to="/" end>
              Inventory
            </NavLink>
            <NavLink className="nav-link" to="/equipment/new">
              Add Equipment
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<EquipmentList />} />
          <Route path="/equipment/new" element={<EquipmentForm />} />
          <Route path="/equipment/:id" element={<EquipmentDetails />} />
          <Route path="/equipment/:id/edit" element={<EquipmentDetails editing />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}