// Without dialog support the image links still open the original screenshots.
const viewer = document.querySelector('dialog');
if (viewer.showModal) {
  const canvas = viewer.querySelector('.canvas');
  const image = canvas.querySelector('img');
  const zoom = viewer.querySelector('#zoom');

  let origin, fit;
  function resize(large) {
    zoom.setAttribute('aria-pressed', String(large));
    zoom.title = large ? '顯示完整畫面' : '放大截圖';
    canvas.classList.toggle('large', large);
    image.style.width = image.style.maxWidth = '';
    const scale = image.clientWidth / 2160;
    canvas.scrollLeft = large ? origin[0] * scale : 0;
    canvas.scrollTop = large ? origin[1] * scale : 0;
  }
  // 手機先讓重點區域（data-fit＝左 上 寬）剛好填滿螢幕寬，再點一下放大
  function focus() {
    resize(false);
    const scale = canvas.clientWidth / fit[2];
    image.style.maxWidth = 'none';
    image.style.width = 2160 * scale + 'px';
    canvas.scrollLeft = fit[0] * scale;
    canvas.scrollTop = fit[1] * scale;
  }

  for (const link of document.querySelectorAll('.preview, .preview-link')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      origin = link.dataset.origin.split(' ').map(Number);
      fit = link.dataset.fit && link.dataset.fit.split(' ').map(Number);
      image.src = link.href;
      image.alt = link.dataset.alt || link.querySelector('img').alt;
      viewer.querySelector('h2').textContent = link.getAttribute('aria-label').replace('放大檢視', '');
      viewer.showModal();
      const small = matchMedia('(max-width: 650px)').matches;
      if (small && fit) image.decode().catch(() => {}).then(focus);
      else resize(small);
    });
  }

  zoom.onclick = image.onclick = () => resize(!canvas.classList.contains('large'));
  viewer.querySelector('#close').onclick = () => viewer.close();
  canvas.onclick = event => { if (event.target === canvas) viewer.close(); };
}
