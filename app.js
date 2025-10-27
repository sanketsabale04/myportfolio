// modal.js

// Create modal element
const modal = document.createElement('div');
modal.id = 'modal';
document.body.appendChild(modal);

// Open modal on click
const marksheets = document.querySelectorAll('.marksheet');
marksheets.forEach(img => {
  img.addEventListener('click', () => {
    modal.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    modal.style.display = 'flex';
  });
});

// Close modal when clicking outside image
modal.addEventListener('click', e => {
  if (e.target === modal) modal.style.display = 'none';
});
