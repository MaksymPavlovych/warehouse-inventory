import { useState, useEffect } from 'react';
export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('favorites') || '[]'); }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem('favorites', JSON.stringify(favorites)); }, [favorites]);
  const addFavorite = (item) => setFavorites(prev => prev.find(f => f.id === item.id) ? prev : [...prev, item]);
  const removeFavorite = (id) => setFavorites(prev => prev.filter(f => f.id !== id));
  const isFavorite = (id) => favorites.some(f => f.id === id);
  return { favorites, addFavorite, removeFavorite, isFavorite };
}
