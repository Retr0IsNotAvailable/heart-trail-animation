const bodyElement = document.querySelector('body');

bodyElement.addEventListener('mousemove', (event) => {
  const xPosition = event.offsetX;
  const yPosition = event.offsetY;
  const spanElement = document.createElement('span');
  const size = Math.random() * 6.25; // size is in rem (1 rem = 16 px)

  spanElement.style.left = (xPosition / 16) + 'rem';
  spanElement.style.top = (yPosition / 16) + 'rem';
  spanElement.style.width = size + 'rem';
  spanElement.style.height = size + 'rem';

  bodyElement.appendChild(spanElement);
  setTimeout(() => spanElement.remove(), 3000);
});