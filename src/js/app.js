import API from './api.js';
import { Storage } from './storage.js';
import { renderCarList, filterCars } from './ui.js';


const initTheme = () => {
  if (Storage.getTheme() === 'sport') document.body.classList.add('theme-sport');

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('theme-sport');
      Storage.saveTheme(document.body.classList.contains('theme-sport') ? 'sport' : 'eco');
    });
  }
};



const applyFilters = (cars, searchQuery = '', type = '') =>
  cars.filter(
    car =>
      car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.toLowerCase())
  ).filter(car => (type ? car.type === type : true));



const sortCarsByPrice = (cars, order = 'asc') =>
  [...cars].sort((a, b) => (order === 'asc' ? a.price - b.price : b.price - a.price));


const getCarBrands = cars => cars.map(car => car.brand);


const getElectricModels = cars =>
  cars.filter(car => car.type === 'electric').map(car => car.model);



const initCarsPage = async () => {
  const container = document.getElementById('cars-container');
  if (!container) return;

  const cars = await API.fetchCars('../data/cars.json');
  renderCarList(cars, container);

  const searchInput = document.getElementById('search-input');
  const typeFilter = document.getElementById('type-filter');
  const sortPriceSelect = document.getElementById('sort-price');

  const updateDisplay = () => {
    let filtered = applyFilters(cars, searchInput?.value || '', typeFilter?.value || '');
    filtered = sortCarsByPrice(filtered, sortPriceSelect?.value || 'asc');
    renderCarList(filtered, container);
  };

  searchInput?.addEventListener('input', updateDisplay);
  typeFilter?.addEventListener('change', updateDisplay);
  sortPriceSelect?.addEventListener('change', updateDisplay);
};



const initDetailsPage = async () => {
  const container = document.getElementById('details-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const carId = Number(params.get('id'));
  if (!carId) return;

  const cars = await API.fetchCars('../data/cars.json');
  const car = cars.find(c => c.id === carId);

  if (!car) {
    container.innerHTML = '<p class="text-muted">Car not found.</p>';
    return;
  }

  container.innerHTML = `
    <div class="car-card">
      <img src="${car.img}" alt="${car.model}" class="w-full h-64 object-cover rounded-lg mb-4">
      <h2 class="text-2xl font-bold">${car.brand} ${car.model}</h2>
      <p class="mb-2">Year: ${car.year} | HP: ${car.horsepower} | Price: $${car.price}</p>
      <p class="mb-4">${car.description}</p>
      <button class="button-action add-fav">❤ Add to Favorites</button>
    </div>
  `;

  const favBtn = container.querySelector('.add-fav');
  favBtn.addEventListener('click', () => {
    Storage.addFavorite(car);
    favBtn.textContent = '✓ Added';
  });
};



const initFavoritesPage = () => {
  const container = document.getElementById('favorites-container');
  if (!container) return;

  const renderFavorites = () => {
    const favorites = Storage.getFavorites();
    container.innerHTML = '';

    if (!favorites.length) {
      container.innerHTML = '<p>No favorite cars yet.</p>';
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3';
    container.appendChild(grid);

    favorites.forEach(car => {
      const card = document.createElement('div');
      card.className = 'car-card';
      card.innerHTML = `
        <img src="${car.img}" alt="${car.model}" class="w-full h-48 object-cover rounded mb-2">
        <h3 class="text-xl font-bold">${car.brand} ${car.model}</h3>
        <p>Year: ${car.year} | HP: ${car.horsepower} | $${car.price}</p>
      `;

      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Remove';
      removeBtn.className = 'button-action mt-2';
      removeBtn.addEventListener('click', () => {
        Storage.removeFavorite(car.id);
        renderFavorites();
      });

      card.appendChild(removeBtn);
      grid.appendChild(card);
    });
  };

  renderFavorites();
};



const initComparePage = () => {
  const container = document.getElementById('compare-container');
  if (!container) return;

  const favorites = Storage.getFavorites();
  container.innerHTML = '';

  if (!favorites.length) {
    container.innerHTML = '<p>No favorite cars to compare. Add some from the cars page.</p>';
    return;
  }

  const scrollWrapper = document.createElement('div');
  scrollWrapper.className = 'overflow-x-auto';
  container.appendChild(scrollWrapper);

  const table = document.createElement('table');
  table.className = 'compare-table min-w-full border border-gray-300 table-auto text-left';
  scrollWrapper.appendChild(table);

  const features = ['Image', 'Brand', 'Model', 'Year', 'Horsepower', 'Price', 'Type'];

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const emptyTh = document.createElement('th');
  emptyTh.className = 'border px-4 py-2 bg-gray-200 text-gray-800 font-semibold';
  emptyTh.textContent = '';
  headerRow.appendChild(emptyTh);

  favorites.forEach(() => {
    const th = document.createElement('th');
    th.className = 'border px-4 py-2 bg-gray-200 text-gray-800 font-semibold';
    th.textContent = '';
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  features.forEach(feature => {
    const row = document.createElement('tr');

    const featureTd = document.createElement('td');
    featureTd.className = 'border px-4 py-2 bg-gray-50 font-semibold text-gray-900';
    featureTd.textContent = feature === 'Image' ? 'Car Image' : feature;
    row.appendChild(featureTd);

    favorites.forEach(car => {
      const valueTd = document.createElement('td');
      valueTd.className = 'border px-4 py-2 bg-white text-gray-900';

      if (feature === 'Image') {
        const img = document.createElement('img');
        img.src = car.img;
        img.alt = car.model;
        img.className = 'w-32 h-20 object-cover rounded mx-auto';
        valueTd.appendChild(img);
      } else {
        let value = '';
        switch (feature) {
          case 'Brand': value = car.brand; break;
          case 'Model': value = car.model; break;
          case 'Year': value = car.year; break;
          case 'Horsepower': value = car.horsepower; break;
          case 'Price': value = `$${car.price}`; break;
          case 'Type': value = car.type; break;
        }
        valueTd.textContent = value;
      }

      row.appendChild(valueTd);
    });

    tbody.appendChild(row);
  });

  table.appendChild(tbody);
};



document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCarsPage();
  initDetailsPage();
  initFavoritesPage();
  initComparePage();
});
