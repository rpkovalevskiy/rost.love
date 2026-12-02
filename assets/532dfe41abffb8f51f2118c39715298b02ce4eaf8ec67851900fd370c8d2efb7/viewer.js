const documents = [...document.querySelectorAll('.credential-card__link')];
const viewer = document.querySelector('.document-viewer');
const image = viewer.querySelector('.document-full');
const counter = viewer.querySelector('.document-counter');
const caption = viewer.querySelector('.document-caption');
const zoom = viewer.querySelector('.zoom-document');
let selected = 0;
let opener;
function displayDocument(index) {
  selected = (index + documents.length) % documents.length;
  const item = documents[selected];
  image.src = item.href;
  image.alt = item.querySelector('img').alt;
  caption.textContent = image.alt;
  counter.textContent = `${selected + 1} / ${documents.length}`;
  viewer.querySelector('.document-original').href = item.href;
  viewer.classList.remove('is-zoomed');
  zoom.textContent = '＋';
  zoom.setAttribute('aria-label', 'Увеличить документ');
  viewer.querySelector('.document-stage').scrollTo(0, 0);
}
documents.forEach((item, index) => item.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  opener = item;
  displayDocument(index);
  viewer.showModal();
  viewer.querySelector('.close-document').focus();
}));
viewer.querySelector('.close-document').addEventListener('click', () => viewer.close());
viewer.querySelector('.previous-document').addEventListener('click', () => displayDocument(selected - 1));
viewer.querySelector('.next-document').addEventListener('click', () => displayDocument(selected + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); displayDocument(selected - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); displayDocument(selected + 1); }
});
viewer.addEventListener('close', () => opener?.focus({preventScroll:true}));
zoom.addEventListener('click', () => {
  const enlarged = viewer.classList.toggle('is-zoomed');
  zoom.textContent = enlarged ? '−' : '＋';
  zoom.setAttribute('aria-label', enlarged ? 'Уменьшить документ' : 'Увеличить документ');
});
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target.classList.contains('document-stage')) viewer.close();
});
