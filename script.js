const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const galleryStages = document.querySelectorAll('[data-gallery]');

galleryStages.forEach((galleryStage) => {
  const cards = Array.from(galleryStage.querySelectorAll('.gallery-card'));
  const prevBtn = galleryStage.querySelector('.gallery-arrow.prev');
  const nextBtn = galleryStage.querySelector('.gallery-arrow.next');
  const dots = Array.from(galleryStage.parentElement?.querySelectorAll('.gallery-dot') ?? []);
  let currentIndex = Math.floor(cards.length / 2);

  const updateGallery = () => {
    cards.forEach((card, index) => {
      card.classList.remove('is-active', 'is-prev', 'is-next', 'is-far-prev', 'is-far-next');
      let offset = index - currentIndex;
      if (offset > cards.length / 2) offset -= cards.length;
      if (offset < -cards.length / 2) offset += cards.length;

      if (offset === 0) card.classList.add('is-active');
      if (offset === -1) card.classList.add('is-prev');
      if (offset === 1) card.classList.add('is-next');
      if (offset === -2) card.classList.add('is-far-prev');
      if (offset === 2) card.classList.add('is-far-next');
    });

    dots.forEach((dot, index) => {
      const isActive = index === currentIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-pressed', String(isActive));
    });
  };

  const goToIndex = (index) => {
    currentIndex = (index + cards.length) % cards.length;
    updateGallery();
  };

  prevBtn?.addEventListener('click', () => goToIndex(currentIndex - 1));
  nextBtn?.addEventListener('click', () => goToIndex(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.index);
      if (!Number.isNaN(index)) goToIndex(index);
    });
  });

  updateGallery();
});
