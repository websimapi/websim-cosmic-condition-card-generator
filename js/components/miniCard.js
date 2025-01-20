import { showHubDialog, handleRegisterToArchive, setShowingHub, showConfirmDialog } from '../ui.js';
import { loadCardToMain } from './card.js';
import { getTypeIcon, getTypeColor } from '../utils.js';
import { sendToCosmicHub } from '../palace.js';

export function createMiniCard(cardData, isHubView = false) {
  const miniCard = document.createElement('div');
  miniCard.className = 'mini-card';
  miniCard.dataset.cardId = cardData.id;
  miniCard.cardData = cardData;
  
  const types = cardData.type ? cardData.type.split('/') : cardData.phenomenonType.split('/');
  const primaryType = types[0].toLowerCase().trim();
  const secondaryType = types[1] ? types[1].toLowerCase().trim() : primaryType;
  const primaryColor = getTypeColor(primaryType);
  const secondaryColor = getTypeColor(secondaryType);
  
  const buttonIcon = isHubView ? `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"/>
    </svg>
  ` : `
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
      <path d="M17.3 6.3l-5.3 5.3-2.3-2.3-1.4 1.4 3.7 3.7 6.7-6.7z"/>
    </svg>
  `;
  
  miniCard.innerHTML = `
    <div class="mini-card-inner" style="background: linear-gradient(135deg, ${primaryColor}26, ${secondaryColor}26 70%),
      radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.1) 100%)">
      <div class="delete-overlay">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12z"/>
        </svg>
      </div>
      <div class="hub-button" title="${isHubView ? 'Register to Archive' : 'Share to Cosmic Hub'}">
        ${buttonIcon}
      </div>
      <h3 class="mini-card-name">${cardData.name}</h3>
      <div class="mini-card-stats">
        <div class="mini-card-type">
          ${types.map(type => `
            <div class="type-icon ${type.toLowerCase().trim()}" title="${type.trim()}">
              ${getTypeIcon(type.trim())}
            </div>
          `).join('')}
        </div>
        <span class="mini-card-stats-text">${cardData.scale || ''} | ${cardData.intensity || ''}</span>
      </div>
      <div class="mini-card-image" style="background-image: url('${cardData.backupImageUrl || cardData.imageUrl}')"></div>
      <div class="mini-card-description">${cardData.description}</div>
    </div>
  `;

  miniCard.addEventListener('click', async (e) => {
    const hubButton = e.target.closest('.hub-button');
    
    if (hubButton) {
      e.stopPropagation();
      try {
        if (isHubView) {
          await handleRegisterToArchive(miniCard.cardData);
        } else {
          await showHubDialog(miniCard.cardData);
        }
      } catch (error) {
        console.error('Failed to handle hub action:', error);
      }
      return;
    }

    if (!e.target.closest('.delete-overlay')) {
      setShowingHub(false);
      
      loadCardToMain(miniCard.cardData);
      
      const viewer = document.querySelector('.collection-viewer');
      if (viewer) {
        const hubToggleBtn = viewer.querySelector('.hub-toggle-btn');
        if (hubToggleBtn) {
          hubToggleBtn.classList.remove('active');
        }
        
        const deleteToggle = viewer.querySelector('.delete-mode-toggle');
        const importBtn = viewer.querySelector('.import-btn');
        const exportBtn = viewer.querySelector('.export-btn');
        
        if (deleteToggle) deleteToggle.style.display = '';
        if (importBtn) importBtn.style.display = '';
        if (exportBtn) exportBtn.style.display = '';
        
        const title = viewer.querySelector('h2');
        if (title) {
          title.textContent = 'Cosmic Phenomena Archive';
        }
        
        viewer.classList.add('hidden');
      }
    }
  });

  return miniCard;
}