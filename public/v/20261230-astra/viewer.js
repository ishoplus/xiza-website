// Without dialog support the image links still open the original screenshots.
const viewer = document.querySelector('dialog');
if (viewer.showModal) {
  const canvas = viewer.querySelector('.canvas');
  const image = canvas.querySelector('img');
  const zoom = viewer.querySelector('#zoom');

  let origin;
  function resize(large) {
    zoom.setAttribute('aria-pressed', String(large));
    zoom.title = large ? '顯示完整畫面' : '放大截圖';
    canvas.classList.toggle('large', large);
    const scale = image.clientWidth / 2160;
    canvas.scrollLeft = large ? origin[0] * scale : 0;
    canvas.scrollTop = large ? origin[1] * scale : 0;
  }

  for (const link of document.querySelectorAll('.preview, .preview-link')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      origin = link.dataset.origin.split(' ').map(Number);
      image.src = link.href;
      image.alt = link.dataset.alt || link.querySelector('img').alt;
      viewer.querySelector('h2').textContent = link.getAttribute('aria-label').replace('放大檢視', '');
      viewer.showModal();
      resize(matchMedia('(max-width: 650px)').matches);
    });
  }

  zoom.onclick = image.onclick = () => resize(!canvas.classList.contains('large'));
  viewer.querySelector('#close').onclick = () => viewer.close();
  canvas.onclick = event => { if (event.target === canvas) viewer.close(); };
}
