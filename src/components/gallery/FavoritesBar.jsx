import { useFavorites } from '../../hooks/useFavorites';
import { useNavigate } from 'react-router-dom';
export default function FavoritesBar() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  if (!favorites.length) return null;
  return <div className="fav-bar" onClick={() => navigate('/favorites')}>❤️ {favorites.length} улюблених</div>;
}
