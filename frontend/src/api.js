const API_URL = 'http://localhost:8000';

export async function searchImages(query) {
  const response = await fetch(
    `${API_URL}/api/images/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error('Search failed');
  }

  return response.json();
}