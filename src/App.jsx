import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { InventoryProvider } from './store/InventoryContext';
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
import Gallery from './pages/Gallery';
import Favorites from './pages/Favorites';
import './App.css';

function Nav() {
  return (
    <nav className="main-nav">
      <span className="nav-brand">📦 Warehouse</span>
      <div className="nav-links">
        <NavLink to="/admin">Адмін</NavLink>
        <NavLink to="/gallery">Галерея</NavLink>
        <NavLink to="/favorites">Улюблені ❤️</NavLink>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <InventoryProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/admin" element={<AdminInventory />} />
          <Route path="/admin/create" element={<AdminInventoryCreate />} />
          <Route path="/admin/:id/edit" element={<AdminInventoryEdit />} />
          <Route path="/admin/:id" element={<AdminInventoryDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </BrowserRouter>
    </InventoryProvider>
  );
}
