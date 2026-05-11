// ===== DOM ELEMENTS =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.getElementById('scrollTop');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBtn = document.getElementById('modalBtn');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const reservationForm = document.getElementById('reservationForm');
const deliveryForm = document.getElementById('deliveryForm');
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

// ===== BURGER MENU =====
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll to top button
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

// ===== SCROLL TO TOP =====
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MENU FILTER =====
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    menuCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeInCard 0.5s ease forwards';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Fade in animation for cards
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeInCard {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);

// ===== MODAL FUNCTIONS =====
function showModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ===== RESERVATION FORM =====
reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;

  if (!name || !phone || !date || !time || !guests) {
    showModal('Ошибка', 'Пожалуйста, заполните все обязательные поля.');
    return;
  }

  showModal(
    'Столик забронирован!',
    `Спасибо, ${name}! Ваш столик на ${guests} ${getGuestWord(guests)} забронирован на ${formatDate(date)} в ${time}. Мы позвоним вам по номеру ${phone} для подтверждения.`
  );

  reservationForm.reset();
});

// ===== DELIVERY FORM =====
deliveryForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('delName').value.trim();
  const phone = document.getElementById('delPhone').value.trim();
  const address = document.getElementById('delAddress').value.trim();

  if (!name || !phone || !address) {
    showModal('Ошибка', 'Пожалуйста, заполните все обязательные поля.');
    return;
  }

  showModal(
    'Заказ принят!',
    `Спасибо, ${name}! Ваш заказ принят. Мы доставим его по адресу: ${address}. Ожидайте звонка на номер ${phone}.`
  );

  deliveryForm.reset();
});

// ===== HELPER FUNCTIONS =====
function getGuestWord(num) {
  if (num === '1') return 'гостя';
  if (['2', '3', '4'].includes(num)) return 'гостя';
  return 'гостей';
}

function formatDate(dateStr) {
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-in class to sections
document.querySelectorAll('.about, .menu, .delivery, .contact').forEach(section => {
  section.classList.add('fade-in');
  observer.observe(section);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SET MIN DATE FOR RESERVATION =====
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
