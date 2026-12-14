const indexBar = document.querySelector('.cv-index');
const header = document.querySelector('.site-header');
const links = [...indexBar.querySelectorAll('a')];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
let activeLink;
let offset = 0;

function updateIndex() {
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= offset + 2);
  const next = links[Math.max(index, 0)];
  if (activeLink === next) return;
  activeLink?.removeAttribute('aria-current');
  next.setAttribute('aria-current', 'location');
  activeLink = next;
}

function measureIndex() {
  const height = header.offsetHeight;
  const sticky = getComputedStyle(indexBar).position === 'sticky';
  offset = height + (sticky ? indexBar.offsetHeight : 0);
  document.documentElement.style.setProperty('--cv-header', height + 'px');
  document.documentElement.style.setProperty('--cv-offset', offset + 'px');
  updateIndex();
}

measureIndex();
const observer = new ResizeObserver(measureIndex);
observer.observe(header);
observer.observe(indexBar);
window.addEventListener('scroll', updateIndex, { passive: true });
window.addEventListener('resize', measureIndex);
