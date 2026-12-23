const hamburguerButton = document.getElementById('hamburguerButton');
const contentDiv = document.getElementById('contentDiv');

const containerNav = document.getElementById('navLinksContainer');
const navLinks = containerNav.getElementsByTagName('a');

// MENU LATERAL

const mobileQuery = window.matchMedia('(width < 768px)');

mobileQuery.addEventListener('change', () => {
  contentDiv.classList.remove('is-open');
});

hamburguerButton.addEventListener('click', () => {
  if (!mobileQuery.matches) return;
  contentDiv.classList.toggle('is-open');
});

Array.from(navLinks).forEach((link) => {
  link.addEventListener('click', () => {
    contentDiv.classList.remove('is-open');
  });
});

// VIDEOS: CARGAR AL ACERCARSE Y REPRODUCIR SOLO SI ESTAN VISIBLES

const portfolioVideos = document.querySelectorAll('.portfolio-video[data-src]');

function loadPortfolioVideo(video) {
  if (!video.hasAttribute('src')) {
    video.src = video.dataset.src;
  }
}

if ('IntersectionObserver' in window) {
  const loadObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      loadPortfolioVideo(target);
      observer.unobserve(target);
    });
  }, { rootMargin: '250px 0px' });

  const playbackObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, intersectionRatio }) => {
      if (intersectionRatio < 0.1) {
        target.pause();
        return;
      }

      loadPortfolioVideo(target);
      // El navegador puede bloquear la reproducción automática o el usuario puede salir del vídeo.
      target.play().catch(() => {});
    });
  }, { threshold: 0.1 });

  portfolioVideos.forEach(video => {
    loadObserver.observe(video);
    playbackObserver.observe(video);
  });
} else {
  portfolioVideos.forEach(video => {
    video.autoplay = true;
    loadPortfolioVideo(video);
  });
}

// CARRUSEL DE JUEGOS

document.addEventListener('DOMContentLoaded', () => {
  const track   = document.getElementById('juegosTrack');
  const prevBtn = document.getElementById('juegosPrev');
  const nextBtn = document.getElementById('juegosNext');
  const dots    = document.querySelectorAll('.juegos-dot');

  if (!track) return;

  const slides = track.querySelectorAll('.juegos-slide');
  const total  = slides.length;
  let currentIndex = 0;

  function update() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  }

  const goNext = () => { currentIndex = (currentIndex + 1) % total; update(); };
  const goPrev = () => { currentIndex = (currentIndex - 1 + total) % total; update(); };

  nextBtn.addEventListener('click', goNext);
  prevBtn.addEventListener('click', goPrev);

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      currentIndex = parseInt(dot.dataset.index, 10);
      update();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft')  goPrev();
  });

  update();
});

// LITE YOUTUBE EMBED

document.addEventListener('DOMContentLoaded', () => {
  const placeholders = document.querySelectorAll('.juegos-video[data-video-id]');

  placeholders.forEach(container => {
    const videoId = container.dataset.videoId;
    const button = container.querySelector('.juegos-video-play');
    if (!videoId || !button) return;

    button.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = button.getAttribute('aria-label') || 'YouTube video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;

      container.innerHTML = '';
      container.appendChild(iframe);
    });
  });
});
