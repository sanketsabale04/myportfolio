// Create modal dynamically
const modal = document.createElement('div');
modal.id = 'modal';
document.body.appendChild(modal);

// Click to open modal for activity photos
const activityImages = document.querySelectorAll('.activity-photo');

activityImages.forEach(img => {
  img.addEventListener('click', () => {
    modal.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    modal.style.display = 'flex';
  });
});

// Click outside image to close modal
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Modal styling
const style = document.createElement('style');
style.textContent = `
  #modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.85);
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
  #modal img {
    max-width: 90%;
    max-height: 90%;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
    transition: transform 0.3s ease;
  }
  #modal img:hover {
    transform: scale(1.02);
  }
`;
document.head.appendChild(style);
