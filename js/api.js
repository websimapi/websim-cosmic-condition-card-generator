export async function getPokemonDescription() {
  try {
    const response = await fetch('/api/ai_completion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        prompt: `Generate a creative description for a cosmic condition or phenomenon. The name should be original and meaningful, derived from astronomical, physical, or cosmic terminology. Focus on space-themed elements like: Space, Expanse, Galactic, Interstellar, Gravitational, Orbital, Atmospheric, Planetary, Stellar, Astral, Cosmic, Temporal, Void, Quantum, Nebula, Solar, Lunar, Meteor, Dimensional, Wormhole, or Constellation.

        Include its type (from the list above), scale, intensity, and a brief poetic description of its appearance and effects. The description should capture the wonder and majesty of cosmic events.

        interface Response {
          name: string;
          description: string;
          type: string;
          scale: string;
          intensity: string;
        }

        Example response (generate something completely different):
        {
          "name": "Quantum Nexus",
          "description": "A mesmerizing convergence of quantum fields that creates a bridge between parallel dimensions, manifesting as a swirling vortex of iridescent energy patterns that bend both space and time.",
          "type": "Quantum/Dimensional",
          "scale": "3.2 parsecs",
          "intensity": "Class V"
        }`,
        data: ""
      }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching cosmic condition:', error);
    return {
      name: 'Error',
      description: 'Failed to generate cosmic condition',
      type: 'Unknown',
      scale: 'Unknown',
      intensity: 'Unknown'
    };
  }
}

export async function generatePokemonImage(description) {
  try {
    const response = await fetch('/api/ai_completion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        prompt: `Generate a unique image URL for a cosmic phenomenon based on this description: "${description}". The image should depict the cosmic event or condition in a scientifically inspired yet artistic way. Return a URL to an image that captures the majesty and scale of the cosmic phenomenon.

        interface Response {
          imageUrl: string;
        }

        Example response (generate something different):
        {
          "imageUrl": "https://example.com/cosmic-image.jpg"
        }`,
        data: description
      }),
    });
    const data = await response.json();
    return data.imageUrl;
  } catch (error) {
    console.error('Error generating cosmic image:', error);
    return null;
  }
}