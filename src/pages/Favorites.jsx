import { useFavorites } from '../hooks/useFavorites';
import { useNavigate } from 'react-router-dom';
export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const navigate = useNavigate();
  return (
    <div className="page">
      <button className="btn-back" onClick={() => navigate('/gallery')}>← Назад</button>
      <h1>❤️ Улюблені</h1>
      {!favorites.length ? <div className="state-msg">Немає улюблених</div> :
        <div className="gallery-grid">
          {favorites.map(item => (
            <div key={item.id} className="gallery-card">
              <div className="card-img-wrap">
                <img src={item.photo} alt={item.inventory_name} />
                <button className="fav-btn active" onClick={() => removeFavorite(item.id)}>❤️</button>
              </div>
              <div className="card-body"><h3>{item.inventory_name}</h3></div>
            </div>
          ))}
        </div>
      }
    </div>
  );
}
