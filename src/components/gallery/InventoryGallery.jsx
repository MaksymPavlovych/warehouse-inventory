import { useState, useEffect } from 'react';
import { getInventory } from '../../services/inventoryApi';
import { useFavorites } from '../../hooks/useFavorites';
import InventoryCard from './InventoryCard';
import InventoryQuickView from './InventoryQuickView';
export default function InventoryGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  useEffect(() => { getInventory().then(data => { setItems(data); setLoading(false); }); }, []);
  const toggleFav = (item) => isFavorite(item.id) ? removeFavorite(item.id) : addFavorite(item);
  if (loading) return <div className="gallery-grid">{[...Array(6)].map((_,i) => <div key={i} className="skeleton-card" />)}</div>;
  if (!items.length) return <div className="state-msg">📭 Галерея порожня</div>;
  return (
    <>
      <div className="gallery-grid">
        {items.map(item => <InventoryCard key={item.id} item={item} onClick={()=>setSelected(item)} isFav={isFavorite(item.id)} onToggleFav={toggleFav} />)}
      </div>
      {selected && <InventoryQuickView item={selected} onClose={()=>setSelected(null)} />}
    </>
  );
}
