document.addEventListener('DOMContentLoaded', () => {
  const listingsContainer = document.getElementById('listings');

  const filterType = document.getElementById('filterType');
  const filterAge = document.getElementById('filterAge');
  const filterCity = document.getElementById('filterCity');
  const applyBtn = document.getElementById('applyFilters');

  let allPets = [];

  async function loadListings() {
    listingsContainer.innerHTML = '';

    try {
      const response = await fetch('/api/pets');
      allPets = await response.json();

      populateCityDropdown(allPets);
      applyFilters();

    } catch (error) {
      console.error(error);
      listingsContainer.innerHTML = '<p>Failed to load listings</p>';
    }
  }

  function populateCityDropdown(pets) {
    const cities = new Set();

    pets.forEach(pet => {
      if (pet.owner && pet.owner.city) {
        cities.add(pet.owner.city);
      }
    });

    filterCity.innerHTML = '<option value="">All Cities</option>';

    [...cities].sort().forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      filterCity.appendChild(option);
    });
  }

  function applyFilters() {
    let pets = [...allPets];

    // TYPE
    if (filterType.value) {
      pets = pets.filter(pet => pet.type === filterType.value);
    }

    // AGE (MAX)
    if (filterAge.value) {
      const maxAge = Number(filterAge.value);
      pets = pets.filter(pet => pet.age <= maxAge);
    }

    // CITY
    if (filterCity.value) {
      pets = pets.filter(
        pet =>
          pet.owner &&
          pet.owner.city === filterCity.value
      );
    }

    renderListings(pets);
  }

  function renderListings(pets) {
  const listingsContainer = document.getElementById('listings');
  listingsContainer.innerHTML = '';

  if (!pets.length) {
    listingsContainer.innerHTML = '<p>No listings found 🐾</p>';
    return;
  }

  pets.forEach(pet => {
    const card = document.createElement('div');
    card.className = 'listing-card';

    let image;
    if (pet.image && pet.image.startsWith('/uploads/')) {
      image = pet.image;
    } else if (pet.type === 'dog') {
      image = '/img/dog.jpg';
    } else if (pet.type === 'cat') {
      image = '/img/cat.jpg';
    } else {
      image = '/img/pet-default.jpg';
    }

    card.innerHTML = `
      <div class="card-image">
        <img src="${image}" alt="pet image" />
      </div>

      <div class="card-content">
        <h3>${pet.name}</h3>
        <p class="meta">${pet.type} • ${pet.age} years</p>
        <p>${pet.description || ''}</p>

        <div class="card-footer">
          <span>${pet.owner?.city || ''}</span>
          <span class="owner">👤 ${pet.owner?.name || ''}</span>
        </div>

        <button class="contact-btn">Show Owner Contact Info</button>

        <div class="contact-info" style="display:none;">
          <p><strong>Name:</strong> ${pet.owner?.name || '-'}</p>
          <p><strong>Email:</strong> ${pet.owner?.email || '-'}</p>
          <p><strong>Phone:</strong> ${pet.owner?.phone || '-'}</p>
        </div>
      </div>
    `;

   
    const contactBtn = card.querySelector('.contact-btn');
    const contactInfo = card.querySelector('.contact-info');

    contactBtn.addEventListener('click', () => {
      const isVisible = contactInfo.style.display === 'block';

      contactInfo.style.display = isVisible ? 'none' : 'block';
      contactBtn.innerText = isVisible
        ? 'Show Owner Contact Info'
        : 'Hide Owner Contact Info';
    });

    listingsContainer.appendChild(card);
  });
}

  

  // İlk yükleme
  loadListings();

  // Filtre uygula
  applyBtn.addEventListener('click', applyFilters);
});
document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');

  if (!logoutBtn) return;

  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // 🔴 ASIL LOGOUT İŞLEMİ
    localStorage.removeItem('user');

    // İstersen tamamen temiz:
    // localStorage.clear();

    // Index'e yönlendir
    window.location.href = 'index.html';
  });
});