const previousButton = document.querySelector('.js-prev-button');
const nextButton = document.querySelector('.js-next-button');
const progressBarLine = document.querySelector('.js-progress-bar-line');
const statusMessage = document.querySelector('.js-status-message');

let width = 0;

nextButton.addEventListener('click', () => {
  if (width < 100) {
    width += 25;

    if (width === 25) {
      document.querySelector('.js-step-number-1').classList.add('bg-green');
      statusMessage.innerText = 'Welcome to GFG Step 1';
    }
    if (width === 50) {
      document.querySelector('.js-step-number-2').classList.add('bg-green');
      statusMessage.innerText = 'Welcome to GFG Step 2';
    }
    if (width === 75) {
      document.querySelector('.js-step-number-3').classList.add('bg-green');
      statusMessage.innerText = 'Welcome to GFG Step 3';
    }
    if (width === 100) {
      document.querySelector('.js-step-number-4').classList.add('bg-green');
      statusMessage.innerText = 'FINISHED';
    }

    progressBarLine.style.width = `${width}%`;
  }
});

previousButton.addEventListener('click', () => {
  if (width > 0) {
    width -= 25;

    if (width === 0) {
      document.querySelector('.js-step-number-1').classList.remove('bg-green');
      statusMessage.innerText = '';
    }
    if (width === 25) {
      document.querySelector('.js-step-number-2').classList.remove('bg-green');
      statusMessage.innerText = 'Welcome to GFG Step 1';
    }
    if (width === 50) {
      document.querySelector('.js-step-number-3').classList.remove('bg-green');
      statusMessage.innerText = 'Welcome to GFG Step 2';
    }
    if (width === 75) {
      document.querySelector('.js-step-number-4').classList.remove('bg-green');
      statusMessage.innerText = 'Welcome to GFG Step 3';
    }

    progressBarLine.style.width = `${width}%`;
  }
});