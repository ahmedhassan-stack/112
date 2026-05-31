/* ================================================================
   LOADER.JS — Loading screen (index.html only)
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Prevent scroll during load
  document.body.style.overflow = 'hidden';

  // Remove loader after 2.5 seconds
  setTimeout(() => {
    loader.style.animation = 'fade-out 0.5s ease forwards';
    loader.style.pointerEvents = 'none';

    setTimeout(() => {
      loader.style.display = 'none';
      document.body.style.overflow = '';
    }, 500);
  }, 2500);
});
