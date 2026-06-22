// Shutterstock API configuration
// The access token is loaded from the environment variable
// In production, this should be proxied through a backend server

const ACCESS_TOKEN = import.meta.env.VITE_SHUTTERSTOCK_TOKEN || '';
const BASE_URL = 'https://api.shutterstock.com/v2';

const headers = {
  'Authorization': `Bearer ${ACCESS_TOKEN}`,
  'Accept': 'application/json',
};

/**
 * Search images on Shutterstock
 * @param {string} query - Search keywords
 * @param {object} options - Search options
 * @returns {Promise<object>} Search results
 */
export async function searchImages(query, options = {}) {
  const {
    page = 1,
    perPage = 20,
    sort = 'popular',
    orientation = '',
    imageType = 'photo',
  } = options;

  const params = new URLSearchParams({
    query,
    page: page.toString(),
    per_page: perPage.toString(),
    sort,
    view: 'full',
  });

  if (orientation) {
    params.append('orientation', orientation);
  }

  if (imageType) {
    params.append('image_type', imageType);
  }

  const response = await fetch(`${BASE_URL}/images/search?${params.toString()}`, {
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get detailed metadata for a single image
 * @param {string} imageId - The Shutterstock image ID
 * @returns {Promise<object>} Image details
 */
export async function getImageDetails(imageId) {
  const response = await fetch(`${BASE_URL}/images/${imageId}?view=full`, {
    headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch image details: ${response.status}`);
  }

  return response.json();
}
