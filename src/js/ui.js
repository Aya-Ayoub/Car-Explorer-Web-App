
export const renderCarList = (cars, container) => {
  container.innerHTML = ''; 
  cars.forEach(car => {
    const card = createCarCard(car); 
    container.appendChild(card);
  });
};


export const createCarCard = (car) => {
  const card = document.createElement('div');
  card.className = 'car-card';
  card.innerHTML = `
    <img src="${car.img}" alt="${car.model}" class="w-full h-48 object-cover rounded mb-2">
    <h3 class="text-xl font-bold">${car.brand} ${car.model}</h3>
    <p>Year: ${car.year} | HP: ${car.horsepower} | Price: $${car.price}</p>
    <a href="details.html?id=${car.id}" class="button-action mt-2 inline-block">View Details</a>
  `;
  return card;
};


export const filterCars = (cars, searchQuery = '', type = '') => 
  cars.filter(car => 
    (car.brand.toLowerCase().includes(searchQuery.toLowerCase()) || car.model.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (type ? car.type === type : true)
  );


export const sortCarsByPrice = (cars, order = 'asc') => {
  return cars.slice().sort((a, b) => order === 'asc' ? a.price - b.price : b.price - a.price);
};


export const getCarBrands = (cars) => cars.map(c => c.brand);


export const getTotalPrice = (cars) => cars.reduce((total, car) => total + car.price, 0);
