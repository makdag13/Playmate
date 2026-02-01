var navLinks = document.getElementById("navLinks");

function showMenu() {
  navLinks.style.right = "0";
}

function hideMenu() {
  navLinks.style.right = "-200px";
}

document.addEventListener('DOMContentLoaded', () => {
  const playmateBtn = document.getElementById('playmateBtn');
  const authNotice = document.getElementById('authNotice');
  const logoutBtn = document.getElementById('logoutBtn');

  /* ===== PLAYMATE BUTTON LOGIC ===== */
  if (playmateBtn) {
    // Sayfa yüklenince login kontrolü
    if (localStorage.getItem('user')) {
      playmateBtn.classList.remove('disabled');
    }

    playmateBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const user = localStorage.getItem('user');

      if (user) {
        // ✅ Login varsa → listings
        window.location.href = 'listings.html';
      } else {
        // ❌ Login yoksa → sayfa içi mesaj göster
        if (authNotice) {
          authNotice.style.display = 'block';
        }
      }
    });
  }

  /* ===== LOGOUT LOGIC ===== */
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('user');
      window.location.href = 'index.html';
    });
  }
});
