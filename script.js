const track = document.getElementById('track');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

const checkButtons = () => {
  if (track.scrollLeft <= 5) {
    btnPrev.style.opacity = '0.3';
    btnPrev.style.pointerEvents = 'none';
  } else {
    btnPrev.style.opacity = '1';
    btnPrev.style.pointerEvents = 'auto';
  }

  const maxScroll = track.scrollWidth - track.clientWidth;
  if (track.scrollLeft >= maxScroll - 5) {
    btnNext.style.opacity = '0.3';
    btnNext.style.pointerEvents = 'none';
  } else {
    btnNext.style.opacity = '1';
    btnNext.style.pointerEvents = 'auto';
  }
};

const scrollByCard = (direction) => {
  const card = document.querySelector('.showcase-card');
  const cardWidth = card.offsetWidth;
  const gap = parseInt(window.getComputedStyle(track).gap) || 32;
  const step = cardWidth + gap;

  const currentIndex = Math.round(track.scrollLeft / step);
  let targetScrollLeft = (currentIndex + direction) * step;

  const maxScroll = track.scrollWidth - track.clientWidth;
  targetScrollLeft = Math.max(0, Math.min(targetScrollLeft, maxScroll));

  track.scrollTo({
    left: targetScrollLeft,
    behavior: 'smooth'
  });
};

btnNext.addEventListener('click', () => scrollByCard(1));
btnPrev.addEventListener('click', () => scrollByCard(-1));

track.addEventListener('scroll', checkButtons);
window.addEventListener('resize', checkButtons);

checkButtons();