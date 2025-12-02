const burger = document.getElementById('"'"'burger'"'"');
const nav = document.getElementById('"'"'nav'"'"');
const links = document.querySelectorAll('"'"'a[href^="#"]'"'"');

if (burger) {
  burger.addEventListener('"'"'click'"'"', () => {
    burger.classList.toggle('"'"'open'"'"');
    nav.classList.toggle('"'"'open'"'"');
  });
}

links.forEach((link) => {
  link.addEventListener('"'"'click'"'"', (e) => {
    const target = document.querySelector(link.getAttribute('"'"'href'"'"'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: '"'"'smooth'"'"' });
      nav.classList.remove('"'"'open'"'"');
      burger.classList.remove('"'"'open'"'"');
    }
  });
});

const topBar = document.getElementById('"'"'top'"'"');
window.addEventListener('"'"'scroll'"'"', () => {
  if (window.scrollY > 20) {
    topBar.classList.add('"'"'scrolled'"'"');
  } else {
    topBar.classList.remove('"'"'scrolled'"'"');
  }
});
