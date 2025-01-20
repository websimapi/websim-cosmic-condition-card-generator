import { getDB } from './db.js';
import { showToast } from './utils.js';

const cosmicHub = new WebsimSocket();

export async function sendToPoGePalace(cardData) {
  try {
    // First fetch the image and convert it to a File object
    const response = await fetch(cardData.imageUrl);
    const blob = await response.blob();
    const file = new File([blob], `${cardData.name}.png`, { type: 'image/png' });
    
    // Upload image to websim storage
    const backupImageUrl = await cosmicHub.upload(file);
    
    // Update local IndexDB record with backup URL
    if (cardData.id) {
      const db = getDB(); // Get database reference
      const transaction = db.transaction(['phenomena'], 'readwrite');
      const store = transaction.objectStore('phenomena');
      const request = store.get(cardData.id);
      
      request.onsuccess = () => {
        const record = request.result;
        if (record) {
          record.backupImageUrl = backupImageUrl;
          store.put(record);
        }
      };
    }
    
    // Create a new record in the palace collection
    const palaceRecord = await cosmicHub.collection('pogemon').create({
      name: cardData.name,
      description: cardData.description,
      pogetype: cardData.type, // Map the type to pogetype for palace
      scale: cardData.scale,
      intensity: cardData.intensity,
      imageUrl: cardData.imageUrl,
      backupImageUrl: backupImageUrl,
      origin_observer: cosmicHub.party.client.username
    });
    
    console.log('New palace record created:', palaceRecord);

    // Get all records from palace and log them
    const allPhenomena = await cosmicHub.collection('pogemon').getList();
    console.log('Current palace collection:', allPhenomena);

    // Subscribe to changes in the palace collection
    cosmicHub.collection('pogemon').subscribe((phenomena) => {
      console.log('Palace collection updated:', phenomena);
    });

    return palaceRecord;
  } catch (error) {
    console.error('Error sending to palace:', error);
    showToast('Failed to send to palace', true);
    throw error;
  }
}

export async function sendToCosmicHub(cardData) {
  try {
    // First fetch the image and convert it to a File object
    const response = await fetch(cardData.imageUrl);
    const blob = await response.blob();
    const file = new File([blob], `${cardData.name}.png`, { type: 'image/png' });
    
    // Upload image to websim storage
    const backupImageUrl = await cosmicHub.upload(file);
    
    // Update local IndexDB record with backup URL
    if (cardData.id) {
      const db = getDB(); // Get database reference
      const transaction = db.transaction(['phenomena'], 'readwrite');
      const store = transaction.objectStore('phenomena');
      const request = store.get(cardData.id);
      
      request.onsuccess = () => {
        const record = request.result;
        if (record) {
          record.backupImageUrl = backupImageUrl;
          store.put(record);
        }
      };
    }
    
    // Create a new record in the CosmicHub collection
    const cosmicRecord = await cosmicHub.collection('phenomenon').create({
      name: cardData.name,
      description: cardData.description,
      phenomenonType: cardData.type, 
      scale: cardData.scale, 
      intensity: cardData.intensity,
      imageUrl: cardData.imageUrl,
      backupImageUrl: backupImageUrl,
      origin_observer: cosmicHub.party.client.username
    });
    
    console.log('New CosmicHub record created:', cosmicRecord);

    // Get all records from CosmicHub and log them
    const allPhenomena = await cosmicHub.collection('phenomenon').getList();
    console.log('Current CosmicHub collection:', allPhenomena);

    // Subscribe to changes in the CosmicHub collection
    cosmicHub.collection('phenomenon').subscribe((phenomena) => {
      console.log('CosmicHub collection updated:', phenomena);
    });

    return cosmicRecord;
  } catch (error) {
    console.error('Error sending to CosmicHub:', error);
    showToast('Failed to send to CosmicHub', true);
    throw error;
  }
}