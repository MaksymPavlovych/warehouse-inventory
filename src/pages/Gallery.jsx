import InventoryGallery from '../components/gallery/InventoryGallery';
import FavoritesBar from '../components/gallery/FavoritesBar';
export default function Gallery() {
  return (
    <div className="page">
      <div className="page-header"><h1>🖼 Галерея інвентарю</h1></div>
      <FavoritesBar />
      <InventoryGallery />
    </div>
  );
}
