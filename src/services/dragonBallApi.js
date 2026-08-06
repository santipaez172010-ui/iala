const API_BASE_URL = 'https://dragonball-api.com/api/characters';

/**
 * Fetch list of characters with optional page and limit parameters
 * @param {number} page 
 * @param {number} limit 
 * @param {string} name 
 * @param {string} gender 
 * @param {string} race 
 * @returns {Promise<Object>}
 */
export async function getCharacters({ page = 1, limit = 10, name = '', gender = '', race = '' } = {}) {
  try {
    let url = `${API_BASE_URL}?page=${page}&limit=${limit}`;
    if (name) {
      url += `&name=${encodeURIComponent(name)}`;
    }
    if (gender) {
      url += `&gender=${encodeURIComponent(gender)}`;
    }
    if (race) {
      url += `&race=${encodeURIComponent(race)}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error fetching characters: ${response.statusText}`);
    }
    const data = await response.json();
    
    // The API returns array directly if filtered by name, or object { items, meta, links } if paginated
    if (Array.isArray(data)) {
      return {
        items: data,
        meta: {
          totalItems: data.length,
          itemCount: data.length,
          itemsPerPage: data.length,
          totalPages: 1,
          currentPage: 1
        }
      };
    }

    return data;
  } catch (error) {
    console.error('Failed to fetch Dragon Ball characters:', error);
    throw error;
  }
}

/**
 * Fetch all characters (or a large batch) for client-side filtering / stats
 */
export async function getAllCharacters(limit = 60) {
  try {
    const response = await fetch(`${API_BASE_URL}?limit=${limit}`);
    if (!response.ok) throw new Error('Error fetching all characters');
    const data = await response.json();
    return data.items || data;
  } catch (error) {
    console.error('Failed to fetch all characters:', error);
    return [];
  }
}

/**
 * Fetch full character details by ID (includes originPlanet & transformations)
 * @param {number|string} id 
 * @returns {Promise<Object>}
 */
export async function getCharacterById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) throw new Error(`Character ${id} not found`);
    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch character ${id}:`, error);
    throw error;
  }
}
