
export const Storage = {
  saveTheme: theme => localStorage.setItem('carTheme', theme),
  getTheme: () => localStorage.getItem('carTheme') || 'eco',
  
  getFavorites: () => JSON.parse(localStorage.getItem('favorites') || '[]'),
  addFavorite: car => {
    const favs = Storage.getFavorites();
    if (!favs.find(f => f.id === car.id)) favs.push(car);
    localStorage.setItem('favorites', JSON.stringify(favs));
  },
  removeFavorite: id => {
    const favs = Storage.getFavorites().filter(c => c.id !== id);
    localStorage.setItem('favorites', JSON.stringify(favs));
  }
};
