
/* ================= MOBILE NAVIGATION ================= */

const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

if (menuBtn && navMenu) {

  menuBtn.addEventListener('click', () => {

    navMenu.classList.toggle('menu-open');

    const expanded = navMenu.classList.contains('menu-open');

    menuBtn.setAttribute('aria-expanded', expanded);

    menuBtn.innerHTML = expanded
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';

  });

  // Close menu after clicking a link

  document.querySelectorAll('#navMenu a').forEach(link => {

    link.addEventListener('click', () => {

      navMenu.classList.remove('menu-open');

      menuBtn.setAttribute('aria-expanded', 'false');

      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

  });

}


/* ================= DESTINATION SEARCH ================= */

const searchForm = document.getElementById('searchForm');

if (searchForm) {

  searchForm.addEventListener('submit', function(e) {

    e.preventDefault();

    const destination = document.getElementById('destinationInput').value.trim();

    const date = document.getElementById('dateInput').value;

    const type = document.getElementById('typeInput').value;

    if (!destination) {
      alert('Please enter your destination!');
      return;
    }

    alert(
      'Your Travel Search:\n' +
      'Destination: ' + destination + '\n' +
      'When: ' + (date || 'Any time') + '\n' +
      'Type: ' + (type || 'Any type')
    );

    document.getElementById('packages').scrollIntoView({
      behavior: 'smooth'
    });

  });

}


/* ================= NEWSLETTER ================= */

const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {

  newsletterForm.addEventListener('submit', function(e) {

    e.preventDefault();

    alert('Thank you for subscribing to Hero Travel!');

    this.reset();

  });

}
