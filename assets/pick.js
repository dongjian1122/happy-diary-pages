'use strict';
const pick = document.getElementById('pick');
const entries = Array.from(document.querySelectorAll('.leaf li'));
let last;
pick.hidden = false;
pick.addEventListener('click', () => {
  const options = entries.filter(entry => entry !== last);
  if (last) last.classList.remove('chosen');
  last = options[Math.floor(Math.random() * options.length)];
  last.classList.add('chosen');
  last.tabIndex = -1;
  last.focus({preventScroll: true});
  last.scrollIntoView({block: 'center'});
});
