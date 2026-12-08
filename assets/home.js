(() => {
  const dialog = document.getElementById('welcome-dialog');
  const video = document.getElementById('welcome-video');
  const status = document.getElementById('welcome-status');
  let opener;
  document.querySelectorAll('[data-open-welcome]').forEach(button => {
    button.addEventListener('click', async () => {
      opener = button;
      status.textContent = '';
      dialog.showModal();
      document.body.classList.add('modal-open');
      try { await video.play(); }
      catch { status.textContent = 'Press Play in the video to start your welcome.'; }
    });
  });
  dialog.querySelector('.close-video').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    document.body.classList.remove('modal-open');
    opener?.focus();
  });
  video.addEventListener('error', () => {
    status.textContent = 'The welcome video could not load. Please refresh the page and try again.';
  });
})();
