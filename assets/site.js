'use strict';
const prompts = JSON.parse(document.querySelector('#ideas').textContent);
let next = 1;
document.querySelector('#another').addEventListener('click', () => {
  document.querySelector('#idea').textContent = prompts[next];
  next = (next + 1) % prompts.length;
});
const steps = document.querySelectorAll('.step button');
const preview = document.querySelector('.gallery img');
const showStep = (selected) => {
  for (const button of steps) {
    const active = button === selected;
    button.setAttribute('aria-expanded', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
  preview.src = selected.dataset.img;
  preview.alt = selected.dataset.alt;
};
for (const button of steps) button.addEventListener('click', () => showStep(button));
showStep(steps[0]);
