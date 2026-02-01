document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const ownerId = user.id || user._id;
  if (!ownerId) {
    localStorage.removeItem('user');
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('welcome').innerText =
    `Welcome, ${user.name} (${user.city})`;
    
document.getElementById('userName').innerText = user.name || '-';
document.getElementById('userEmail').innerText = user.email || '-';
document.getElementById('phone').innerText = user.phone || '-';
document.getElementById('userCity').innerText = user.city || '-';


  const petForm = document.getElementById('petForm');
  const messageEl = document.getElementById('petMessage');

  petForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    
    const formData = new FormData();
    formData.append('owner', ownerId);
    formData.append('name', document.getElementById('petName').value.trim());
    formData.append('type', document.getElementById('petType').value);
    formData.append('age', Number(document.getElementById('petAge').value));
    formData.append('gender', document.getElementById('petGender').value.trim());
    formData.append(
      'description',
      document.getElementById('petDescription').value.trim()
    );

    const imageInput = document.getElementById('petImage');
    if (imageInput.files && imageInput.files[0]) {
      formData.append('image', imageInput.files[0]);
    }

    try {
      const response = await fetch('/api/pets', {
        method: 'POST',
        body: formData, // ❗ headers YOK
      });

      const data = await response.json();

      if (!response.ok) {
        messageEl.innerText = data.message || 'Failed to add listing';
        return;
      }

      messageEl.innerText = data.message;
      petForm.reset();
      loadMyListings(ownerId);

    } catch (error) {
      console.error(error);
      messageEl.innerText = 'Server error';
    }
  });

  loadMyListings(ownerId);

  async function loadMyListings(userId) {
  const container = document.getElementById('myListings');
  container.innerHTML = '';

  try {
    const response = await fetch(`/api/pets/user/${userId}`);
    const pets = await response.json();

    if (!pets.length) {
      container.innerHTML = '<p>You have not added any listings yet.</p>';
      return;
    }

    pets.forEach(pet => {
      const card = document.createElement('div');
      card.className = 'listing-card';

      // Görsel seçimi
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

          <button class="delete-btn">Delete Listing</button>
        </div>
      `;

      // 🔴 DELETE EVENT BURADA
      const deleteBtn = card.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', async () => {
        console.log('DELETE CLICKED:', pet._id);
        await deletePet(pet._id);
        loadMyListings(userId);
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    container.innerHTML = '<p>Failed to load your listings.</p>';
  }
}

async function deletePet(petId) {
  try {
    const response = await fetch(`/api/pets/${petId}`, {
      method: 'DELETE',
    });

    const data = await response.json();
    console.log('DELETE RESPONSE:', data);

    if (!response.ok) {
      alert(data.message || 'Delete failed');
    }
  } catch (error) {
    console.error('DELETE ERROR:', error);
  }
}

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