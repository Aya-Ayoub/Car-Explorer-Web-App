// src/js/api.js
const API = {
  fetchCars: async (path = '../data/cars.json') => {
    const res = await fetch(path);
    if (!res.ok) throw new Error('Cannot fetch cars.json');
    return res.json();
  }
};

export default API;
