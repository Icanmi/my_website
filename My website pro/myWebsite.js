const sideNav = document.getElementById('side-nav');
const hamburger = document.getElementById('hamburger');

hamburger.addEventListener('click', () => {
  sideNav.classList.toggle('active'); 
  hamburger.classList.toggle('active'); 
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !sideNav.contains(e.target)) {
    sideNav.classList.remove('active');
    hamburger.classList.remove('active');
  }
});
