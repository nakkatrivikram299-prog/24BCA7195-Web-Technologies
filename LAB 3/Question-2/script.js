const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);

function getData() {
  header.innerHTML = '<img src="header.png" alt="Header Image" />';
  title.innerHTML = 'Rainy Day Desk Setup';
  excerpt.innerHTML = 'A quiet, cozy workspace by a rain-streaked window, lit by the warm glow of a desk lamp.';
  profile_img.innerHTML = '<img src="profile.png" alt="Author Profile" />';
  name.innerHTML = 'Trivikram .N';
  date.innerHTML = 'DEC 18, 2026';

  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}
