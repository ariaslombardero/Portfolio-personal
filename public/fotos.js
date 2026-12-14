// Las dos páginas comparten un visor; la imagen grande solo se pide al abrirlo.
document.addEventListener('click', event => {
  const trigger = event.target.closest('button[data-photo]');
  if (!trigger) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'photo-viewer';
  dialog.setAttribute('aria-label', trigger.querySelector('img').alt);
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Cerrar imagen');
  const image = new Image();
  image.alt = trigger.querySelector('img').alt;
  image.src = trigger.dataset.photo;
  dialog.append(close, image);
  document.body.append(dialog);
  dialog.addEventListener('click', e => {
    if (e.target !== image) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), {once: true});
  dialog.showModal();
});
