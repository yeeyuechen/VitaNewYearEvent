const tiers = [...document.querySelectorAll('.machine details')];
const expand = document.querySelector('#expand');

function updateExpandButton() {
  const allOpen = tiers.every(tier => tier.open);
  expand.querySelector('span').textContent = allOpen ? '全部收起' : '全部展开';
  expand.classList.toggle('collapse', allOpen);
}

expand.addEventListener('click', () => {
  const open = tiers.some(tier => !tier.open);
  tiers.forEach(tier => { tier.open = open; });
});

tiers.forEach(tier => tier.addEventListener('toggle', updateExpandButton));
updateExpandButton();

const backToTop = document.querySelector('#back-to-top');
const banner = document.querySelector('.banner');
const bannerObserver = new IntersectionObserver(([entry]) => {
  backToTop.hidden = entry.isIntersecting;
});
bannerObserver.observe(banner);

backToTop.addEventListener('click', () => {
  banner.querySelector('h1').focus({ preventScroll: true });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
});
