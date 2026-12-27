const previousButton = document.querySelector('.js-prev-button');
const nextButton = document.querySelector('.js-next-button');
const progressBarLine = document.querySelector('.js-progress-bar-line');
const statusMessage = document.querySelector('.js-status-message');
const buttonsContainer = document.querySelector('.js-buttons-container');

let width = 0;

nextButton.addEventListener('click', () => {
  if (statusMessage.classList.contains('animate-opacity') && buttonsContainer.classList.contains('animate-opacity')) {
    statusMessage.classList.remove('animate-opacity');
    buttonsContainer.classList.remove('animate-opacity');
    void statusMessage.offsetWidth;
    void buttonsContainer.offsetWidth;
  }

  statusMessage.classList.add('animate-opacity');
  buttonsContainer.classList.add('animate-opacity');

  if (previousButton.classList.contains('remove-button')){
    previousButton.classList.remove('remove-button');
  }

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
      nextButton.classList.add('remove-button');
    }

    progressBarLine.style.width = `${width}%`;
  }
});

previousButton.addEventListener('click', () => {
  if (statusMessage.classList.contains('animate-opacity') && buttonsContainer.classList.contains('animate-opacity')) {
    statusMessage.classList.remove('animate-opacity');
    buttonsContainer.classList.remove('animate-opacity');
    void statusMessage.offsetWidth;
    void buttonsContainer.offsetWidth;
  }

  statusMessage.classList.add('animate-opacity');
  buttonsContainer.classList.add('animate-opacity');
  
  if (nextButton.classList.contains('remove-button')) {
    nextButton.classList.remove('remove-button');
  }

  if (width > 0) {
    width -= 25;

    if (width === 0) {
      document.querySelector('.js-step-number-1').classList.remove('bg-green');
      statusMessage.innerText = '';
      previousButton.classList.add('remove-button');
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