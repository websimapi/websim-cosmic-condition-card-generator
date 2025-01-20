let db;

export const initDB = () => {
  const request = indexedDB.open('CosmicConditions', 1);
  
  request.onerror = (event) => {
    console.error('Database error:', event.target.error);
  };

  request.onupgradeneeded = (event) => {
    db = event.target.result;
    if (!db.objectStoreNames.contains('phenomena')) {
      const store = db.createObjectStore('phenomena', { keyPath: 'id', autoIncrement: true });
      store.createIndex('name', 'name', { unique: false });
      store.createIndex('timestamp', 'timestamp', { unique: false });
    }
  };

  request.onsuccess = (event) => {
    db = event.target.result;
  };
};

export const saveCard = async (cardData) => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['phenomena'], 'readwrite');
    const store = transaction.objectStore('phenomena');
    
    const newPhenomenon = {
      name: cardData.name,
      description: cardData.description,
      type: cardData.type,
      scale: cardData.scale,
      intensity: cardData.intensity,
      imageUrl: cardData.imageUrl,
      backupImageUrl: cardData.backupImageUrl,
      timestamp: new Date().getTime()
    };

    const request = store.add(newPhenomenon);

    request.onsuccess = () => {
      newPhenomenon.id = request.result;
      resolve(newPhenomenon);
    };
    request.onerror = () => reject(request.error);
  });
};

export const getAllCards = async () => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['phenomena'], 'readonly');
    const store = transaction.objectStore('phenomena');
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const deleteCard = async (id) => {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['phenomena'], 'readwrite');
    const store = transaction.objectStore('phenomena');
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const getDB = () => db;