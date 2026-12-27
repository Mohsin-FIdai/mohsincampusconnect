const OPEN_LIBRARY_BASE = 'https://openlibrary.org';

/**
 * Search books using the Open Library public search API.
 * Returns normalized book objects ready for UI rendering.
 */
export async function searchBooks(query, signal) {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  const url = `${OPEN_LIBRARY_BASE}/search.json?q=${encodeURIComponent(trimmed)}&limit=16`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Open Library request failed (${response.status})`);
  }

  const data = await response.json();
  const docs = Array.isArray(data.docs) ? data.docs : [];

  return docs.map((doc) => ({
    key: doc.key,
    title: doc.title || 'Untitled Book',
    author: Array.isArray(doc.author_name) && doc.author_name.length > 0
      ? doc.author_name.slice(0, 2).join(', ')
      : 'Unknown Author',
    year: doc.first_publish_year || 'N/A',
    coverUrl: doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : null,
    infoUrl: doc.key ? `${OPEN_LIBRARY_BASE}${doc.key}` : OPEN_LIBRARY_BASE,
  }));
}
