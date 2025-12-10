const rainContainer = document.querySelector('.rain-container'); // Or canvas element

function createRaindrop() {
  const raindrop = document.createElement('div');
  raindrop.classList.add('raindrop');
  
  // Randomize position, size, and animation duration for variety
  raindrop.style.left = Math.random() * window.innerWidth + 'px';
  raindrop.style.animationDuration = Math.random() * 2 + 1 + 's'; // 1-3 seconds
  raindrop.style.width = Math.random() * 2 + 1 + 'px'; // 1-3px wide
  raindrop.style.height = Math.random() * 20 + 10 + 'px'; // 10-30px high

  rainContainer.appendChild(raindrop);

  // Remove raindrop after it falls out of view to optimize performance
  setTimeout(() => {
    raindrop.remove();
  }, parseFloat(raindrop.style.animationDuration) * 1000);
}

// Create new raindrops at regular intervals
setInterval(createRaindrop, 50); // Create a new raindrop every 50ms