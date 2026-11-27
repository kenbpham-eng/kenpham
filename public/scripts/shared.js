// Scripts shared across pages

const BACK_TO_TOP_THRESHOLD_PX = 300; // show the button once the page has scrolled this far
const FADE_OUT_MS = 200;              // matches the button's opacity transition

// The ↑ button: fades in after scrolling down and returns to the top. It's a <button>, so Enter and
// Space already trigger its click handler
export function initBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  function updateVisibility() {
    if (window.scrollY > BACK_TO_TOP_THRESHOLD_PX) {
      button.style.display = 'flex';
      button.style.opacity = '1';
    } else {
      button.style.opacity = '0';
      setTimeout(() => { button.style.display = 'none'; }, FADE_OUT_MS);
    }
  }

  window.addEventListener('scroll', updateVisibility);
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    button.blur();
  });
}
