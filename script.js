// Simple gallery renderer + lightbox
const images = [
  {src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80&auto=format&fit=crop', caption: 'Misty mountain'},
  {src: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=1600&q=80&auto=format&fit=crop', caption: 'Golden field'},
  {src: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&q=80&auto=format&fit=crop', caption: 'City skyline'},
  {src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80&auto=format&fit=crop', caption: 'Desert dunes'},
  {src: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1600&q=80&auto=format&fit=crop', caption: 'Forest path'},
  {src: 'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=1600&q=80&auto=format&fit=crop', caption: 'Coastal cliffs'}
];

const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
let currentIndex = 0;

function renderGallery(){
  images.forEach((img, i) => {
    const card = document.createElement('button');
    card.className = 'card';
    card.setAttribute('aria-label', img.caption || `Image ${i+1}`);
    card.innerHTML = `<img loading="lazy" src="${img.src}" alt="${img.caption||''}"><div class="meta">${img.caption||''}</div>`;
    card.addEventListener('click', () => openLightbox(i));
    galleryGrid.appendChild(card);
  });
}

function openLightbox(i){
  currentIndex = i;
  lbImage.src = images[i].src;
  lbImage.alt = images[i].caption || '';
  lbCaption.textContent = images[i].caption || '';
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox(){
  lightbox.setAttribute('aria-hidden', 'true');
  lbImage.src = '';
}

function showPrev(){
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openLightbox(currentIndex);
}
function showNext(){
  currentIndex = (currentIndex + 1) % images.length;
  openLightbox(currentIndex);
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', showPrev);
lbNext.addEventListener('click', showNext);

// keyboard
document.addEventListener('keydown', (e) => {
  if (lightbox.getAttribute('aria-hidden') === 'false'){
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  }
});

// click outside to close
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

renderGallery();