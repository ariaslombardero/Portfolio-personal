const trainingVideo = document.querySelector('#training-video');
if (trainingVideo) {
  const player = trainingVideo.querySelector('iframe');
  document.querySelector('.training-play').addEventListener('click', () => {
    trainingVideo.showModal();
    player.src = 'https://player.vimeo.com/video/1188057315?dnt=1&title=0&byline=0&portrait=0&autoplay=1';
  });
  trainingVideo.addEventListener('close', () => player.removeAttribute('src'));
  trainingVideo.addEventListener('click', event => {
    if (event.target === trainingVideo) trainingVideo.close();
  });
}

const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    }
  });
}

const programFilters = document.querySelectorAll('[data-program-filter]');
programFilters.forEach((button) => button.setAttribute('aria-pressed', String(button.classList.contains('active'))));
programFilters.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.programFilter;
    document.querySelectorAll('[data-program-filter]').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('[data-program-category]').forEach((program) => {
      program.classList.toggle('hidden', filter !== 'todos' && program.dataset.programCategory !== filter);
    });
  });
});

const gallery = document.querySelector('.case-hero-proof');
if (gallery) {
  const games = [...document.querySelectorAll('.gamepic')];
  const samples = [
    ...games.map(image => [image.src, image.alt]),
    ...Array.from(document.querySelectorAll('.video-card'), card => [
      card.querySelector('video').poster, 'Tutorial de ' + card.querySelector('h3').textContent,
    ]),
  ];
  let current = 0;
  gallery.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.step) + samples.length) % samples.length;
      const [source, label] = samples[current];
      const image = gallery.querySelector('img');
      image.src = source;
      image.alt = label;
      gallery.querySelector('span').textContent = (current + 1) + ' / ' + samples.length + ' · ' + label;
    });
  });

  const tabs = document.querySelectorAll('.game-options button');
  tabs.forEach((tab, index) => tab.addEventListener('click', () => {
    tabs.forEach(button => button.setAttribute('aria-pressed', String(button === tab)));
    games.forEach((image, i) => { image.hidden = i !== index; });
  }));

  const flash = document.querySelector('.flash');
  const question = flash.querySelector('b').textContent;
  flash.addEventListener('click', () => {
    const answer = flash.getAttribute('aria-pressed') !== 'true';
    flash.setAttribute('aria-pressed', String(answer));
    flash.firstElementChild.textContent = answer ? 'Gemini · Resposta' : 'Gemini · Pregunta';
    flash.querySelector('b').textContent = answer
      ? 'Non usar Drive real, documentos da entidade, expedientes nin datos persoais nas probas.'
      : question;
    flash.lastElementChild.textContent = answer ? 'Volver á pregunta ↻' : 'Ver resposta ↻';
  });
}
