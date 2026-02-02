/* Simple lightbox & slideshow script */
const images = [
  'WhatsApp%20Image%202026-02-02%20at%2015.16.22.jpeg',
  'WhatsApp%20Image%202026-02-02%20at%2015.16.23%20%281%29.jpeg',
  'WhatsApp%20Image%202026-02-02%20at%2015.16.23%20%282%29.jpeg',
  'WhatsApp%20Image%202026-02-02%20at%2015.16.23.jpeg',
  'WhatsApp%20Image%202026-02-02%20at%2015.16.24.jpeg'
];

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const caption = document.getElementById('caption');
let current = 0;
let slideshowInterval = null;
let slideshowTimeout = null;
let slideshowOnComplete = null;

function openLightbox(i){
  current = i;
  lightboxImage.src = images[current];
  caption.textContent = `Photo ${current+1} of ${images.length}`;
  lightbox.setAttribute('aria-hidden','false');
  document.body.classList.add('no-scroll');
}

function closeLightbox(){
  lightbox.setAttribute('aria-hidden','true');
  lightboxImage.src = '';
  // stop timers and trigger onComplete if any
  stopSlideshow();
  const cb = slideshowOnComplete;
  slideshowOnComplete = null;
  if (typeof cb === 'function') cb();
}

function next(){
  current = (current + 1) % images.length;
  openLightbox(current);
}
function prev(){
  current = (current - 1 + images.length) % images.length;
  openLightbox(current);
}

function startSlideshow({loop = true, onComplete = null} = {}){
  stopSlideshow();
  slideshowOnComplete = onComplete;
  openLightbox(0);
  if(loop){
    slideshowInterval = setInterval(next, 2800);
  } else {
    slideshowInterval = setInterval(() => {
      if (current >= images.length - 1){
        clearInterval(slideshowInterval);
        slideshowInterval = null;
        slideshowTimeout = setTimeout(() => {
          closeLightbox();
        }, 1400);
      } else {
        next();
      }
    }, 2800);
  }
}
function stopSlideshow(){
  if(slideshowInterval){clearInterval(slideshowInterval);slideshowInterval=null}
  if(slideshowTimeout){clearTimeout(slideshowTimeout);slideshowTimeout=null}
}

function revealHome(){
  const intro = document.getElementById('intro');
  if(intro) intro.classList.add('hidden');
  document.body.classList.remove('no-scroll');
  window.scrollTo({top:0, behavior:'smooth'});
}

// Attach events
document.querySelectorAll('.photo').forEach(btn => {
  btn.addEventListener('click', e => openLightbox(Number(btn.dataset.index)));
});

document.querySelector('#startSlideshow').addEventListener('click', () => startSlideshow({loop:false, onComplete: revealHome}));
const startIntroBtn = document.getElementById('startIntroBtn');
if (startIntroBtn){
  startIntroBtn.addEventListener('click', () => {
    const intro = document.getElementById('intro');
    if (intro) intro.classList.add('hidden');
    startSlideshow({loop:false, onComplete: revealHome});
  });
}

lightbox.querySelector('.close').addEventListener('click', closeLightbox);
lightbox.querySelector('.next').addEventListener('click', next);
lightbox.querySelector('.prev').addEventListener('click', prev);

// Keyboard nav
document.addEventListener('keydown', e => {
  if(lightbox.getAttribute('aria-hidden') === 'false'){
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowRight') next();
    if(e.key === 'ArrowLeft') prev();
  }
});

// Click outside to close
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });

// Ensure images load faster (preload)
images.forEach(src=>{const i=new Image();i.src=src;});

// Focus the intro button for keyboard accessibility
window.addEventListener('DOMContentLoaded', () => {
  const startIntroBtn = document.getElementById('startIntroBtn');
  if (startIntroBtn) startIntroBtn.focus();
});
