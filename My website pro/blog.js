function toggleMenu() {
  const menu = document.getElementById('dropdown-menu');
  menu.classList.toggle('hidden');
}

// Show popup after a delay
window.onload = () => {me
  setTimeout(() => {
    document.getElementById('popup').classList.remove('hidden');
  }, 300000); // Show after 5 minutes
};