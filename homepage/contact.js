const copy = document.querySelector('#copy');
const copied = document.querySelector('#copied');
copy.hidden = !navigator.clipboard;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('hello@cloudlyrics.org');
    copied.textContent = 'Address copied.';
  } catch {
    copied.textContent = 'Couldn’t copy. Select the address instead.';
  }
});
