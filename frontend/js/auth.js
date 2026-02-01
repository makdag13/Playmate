document.addEventListener('DOMContentLoaded', () => {
  const messageEl = document.getElementById('message');

  /* =======================
     REGISTER
  ======================== */
  const registerForm = document.getElementById('registerForm');

 if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value.trim();
    const city = document.getElementById('city').value.trim();

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, password, city }),
      });

      const data = await response.json();
      messageEl.innerText = data.message || 'Register failed';

      if (response.ok) {
        // Başarılıysa yönlendir
        window.location.href = 'register.html';
      }

    } catch (error) {
      console.error(error);
      messageEl.innerText = 'Register request failed';
    }
  });
}

  /* =======================
     LOGIN
  ======================== */
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
          messageEl.innerText = data.message || 'Login failed';
          return;
        }

        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = 'dashboard.html';

      } catch (error) {
        console.error(error);
        messageEl.innerText = 'Login request failed';
      }
    });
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