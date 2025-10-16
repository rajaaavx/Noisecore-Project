const membership = document.querySelector('.membership-container');

window.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const width = window.innerWidth;
  const height = window.innerHeight;

  const offsetX = (mouseX / width - 0.5) * 30;  // nilai -15 sampai +15
  const offsetY = (mouseY / height - 0.5) * 30;

  membership.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
});