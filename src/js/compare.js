
import { Storage } from './storage.js';

export const getCompareCars = () => Storage.getFavorites().slice(0, 3);

export const renderCompareTable = (cars, container) => {
  container.innerHTML = '';
  if (cars.length < 2) {
    container.innerHTML = '<p class="text-muted">Select at least 2 cars to compare</p>';
    return;
  }

 
  const table = document.createElement('table');
  table.className = 'w-full border-collapse border border-gray-300';


  const header = document.createElement('tr');
  header.innerHTML = '<th class="border p-2">Feature</th>' + cars.map(c => `<th class="border p-2">${c.brand} ${c.model}</th>`).join('');
  table.appendChild(header);


  const features = ['year', 'price', 'horsepower', 'fuel', 'type', 'seats', 'range', 'zeroToSixty'];
  features.forEach(f => {
    const row = document.createElement('tr');
    row.innerHTML = `<td class="border p-2 font-bold">${f}</td>` + cars.map(c => `<td class="border p-2">${c[f] || c.features?.[f] || '-'}</td>`).join('');
    table.appendChild(row);
  });

  container.appendChild(table);
};
