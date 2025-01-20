import { getTypeIcon, getTypeColor } from '../utils.js';

export function handleHover(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const rotateX = (y - centerY) / 20;
  const rotateY = -(x - centerX) / 20;
  
  // Add cosmic parallax effect
  const depth = 1.02;
  
  card.style.transform = `
    perspective(2000px) 
    rotateX(${rotateX}deg) 
    rotateY(${rotateY}deg) 
    scale3d(${depth}, ${depth}, ${depth})
  `;

  // Add cosmic glow effect
  const glowX = (x - centerX) / rect.width;
  const glowY = (y - centerY) / rect.height;
  card.style.setProperty('--glow-position-x', `${50 + glowX * 50}%`);
  card.style.setProperty('--glow-position-y', `${50 + glowY * 50}%`);
}

export function resetHover(e) {
  const card = e.currentTarget;
  card.style.transform = 'perspective(2000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  card.style.transition = 'transform 0.5s ease';
  
  setTimeout(() => {
    card.style.transition = '';
  }, 500);
}

export async function loadCardToMain(cardData) {
  const cardContainer = document.getElementById('cardContainer');
  
  const existingCard = document.querySelector('.card');
  const existingSubmenu = document.querySelector('.submenu');
  if (existingCard) existingCard.remove();
  if (existingSubmenu) existingSubmenu.remove();

  const card = document.createElement('div');
  card.className = 'card show';
  
  const cardInner = document.createElement('div');
  cardInner.className = 'card-inner flipped';
  
  const types = cardData.type.split('/');
  const primaryType = types[0].toLowerCase().trim();
  const secondaryType = types[1] ? types[1].toLowerCase().trim() : primaryType;
  const primaryColor = getTypeColor(primaryType);
  const secondaryColor = getTypeColor(secondaryType);
  
  cardInner.innerHTML = `
    <div class="card-front" style="background: linear-gradient(135deg, ${primaryColor}26, ${secondaryColor}26 70%)">
      <h2 class="cosmic-name">${cardData.name}</h2>
      <div class="card-image-container">
        <img class="cosmic-image" src="${cardData.imageUrl}" alt="${cardData.description}">
      </div>
      <div class="stats-container">
        <div class="type-wrapper">
          ${types.map(type => `
            <div class="type-icon ${type.toLowerCase().trim()}" title="${type.trim()}">
              ${getTypeIcon(type.trim())}
            </div>
          `).join('')}
        </div>
        <p class="cosmic-stats">${cardData.scale} | ${cardData.intensity}</p>
      </div>
      <div class="card-description">
        <p class="cosmic-description">${cardData.description}</p>
      </div>
    </div>
    <div class="card-back">
      <div class="card-back-design">
        <svg class="card-back-logo" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="2"/>
          <circle cx="50" cy="50" r="20" fill="currentColor"/>
          <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" stroke-width="2"/>
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4,4"/>
        </svg>
        <div class="card-back-pattern"></div>
      </div>
    </div>
  `;
  
  card.appendChild(cardInner);
  cardContainer.appendChild(card);

  const submenu = document.createElement('div');
  submenu.className = 'submenu hidden';
  
  submenu.innerHTML = `
    <div class="submenu-grid">
      <div class="stat-box">
        <div class="stat-label">Phenomenon</div>
        <div class="stat-value">${cardData.name}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Classification</div>
        <div class="stat-value">${cardData.type}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Scale</div>
        <div class="stat-value">${cardData.scale}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Intensity</div>
        <div class="stat-value">${cardData.intensity}</div>
      </div>
    </div>
    <div class="description-box">
      <div class="description-title">Phenomenon Description</div>
      <div class="full-description">${cardData.description}</div>
    </div>
  `;
  
  cardContainer.appendChild(submenu);
  
  card.addEventListener('mousemove', handleHover);
  card.addEventListener('mouseleave', resetHover);
  
  card.addEventListener('click', (e) => {
    const cardInner = e.currentTarget.querySelector('.card-inner');
    cardInner.classList.toggle('flipped');
    
    if (!cardInner.classList.contains('flipped')) {
      setTimeout(() => {
        submenu.classList.remove('hidden');
      }, 400);
    } else {
      submenu.classList.add('hidden');
    }
  });

  setTimeout(() => {
    const cardInner = card.querySelector('.card-inner');
    cardInner.classList.remove('flipped');
    setTimeout(() => {
      submenu.classList.remove('hidden');
    }, 400);
  }, 100);
}