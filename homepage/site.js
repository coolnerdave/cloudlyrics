const preview = document.querySelector('.screen img');
const film = document.querySelector('#film');
const play = document.querySelector('#play-demo');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function markPlaying(active) {
  play.setAttribute('aria-label', active ? 'Pause demo' : 'Play demo');
}
function showStill() {
  film.pause();
  film.hidden = true;
  preview.hidden = false;
}
async function startDemo() {
  film.hidden = false;
  preview.hidden = true;
  film.muted = true;

  try {
    await film.play();
  } catch (error) {
    if (error.name === 'AbortError' || film.hidden) return;
    showStill();
    if (film.error) play.hidden = true;
  }
}
film.addEventListener('playing', () => markPlaying(true));
film.addEventListener('pause', () => markPlaying(false));
play.addEventListener('click', () => {
  if (!film.paused) film.pause();
  else startDemo();
});
reduced.addEventListener('change', () => {
  if (reduced.matches && !film.hidden) showStill();
});
if (!reduced.matches && !navigator.connection?.saveData) startDemo();
play.hidden = false;

if (/Firefox\//.test(navigator.userAgent)) {
  const [chrome, firefox] = document.querySelectorAll('.stores .action');
  chrome.before(firefox);
  firefox.classList.add('primary');
  chrome.classList.remove('primary');
}

const mobile = document.querySelector('#mobile');
const phone = matchMedia('(max-width: 760px) and (pointer: coarse)');
function setDevice() {
  const handheld = phone.matches || /Android|iPhone|iPod|iPad/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  mobile.hidden = !handheld;
  document.querySelector('.free').hidden = handheld;
}
phone.addEventListener('change', setDevice);
setDevice();

document.querySelector('#save').addEventListener('click', async () => {
  const field = mobile.querySelector('input');
  const status = document.querySelector('#status');
  const url = field.value;
  if (navigator.share) {
    try {
      await navigator.share({title:'CloudLyrics for SoundCloud', url});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    status.textContent = 'Link copied. Open it on your desktop.';
  } catch {
    status.textContent = 'Copy this link to open on your desktop.';
    field.hidden = false;
    field.focus();
    field.select();
  }
});

const review = document.querySelector('.translated');
const translate = review.querySelector('button');
const original = review.querySelector('[lang="ru"]');
const english = review.querySelector('[lang="en"]');
translate.hidden = false;
function showEnglish(active) {
  original.setAttribute("aria-hidden", String(active));
  english.setAttribute("aria-hidden", String(!active));
  translate.textContent = active ? 'Русский' : 'English';
  translate.lang = active ? 'ru' : 'en';
}
review.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') showEnglish(true);
});
review.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !review.matches(':focus-within')) showEnglish(false);
});
review.querySelector('a').addEventListener('focus', event => {
  if (event.target.matches(':focus-visible')) showEnglish(true);
});
review.addEventListener('focusout', event => {
  if (!review.contains(event.relatedTarget)) showEnglish(false);
});
review.addEventListener('keydown', event => {
  if (event.key === 'Escape') showEnglish(false);
});
translate.addEventListener('click', () => showEnglish(english.getAttribute('aria-hidden') === 'true'));

if ('IntersectionObserver' in window && !reduced.matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      reveal.unobserve(entry.target);
    }
  }, {threshold:0.12});
  document.querySelectorAll('.features article').forEach(card => reveal.observe(card));
}
