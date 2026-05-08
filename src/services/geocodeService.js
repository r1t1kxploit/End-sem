/**
 * Reverse geocoding using BigDataCloud free API (no key required).
 * Falls back to ocean/region labels when no city is found.
 */
export async function reverseGeocode(lat, lon) {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocode failed');
    const data = await res.json();

    // Build a human-readable location string
    const parts = [
      data.locality,
      data.city,
      data.principalSubdivision,
      data.countryName,
    ].filter(Boolean);

    if (parts.length > 0) return parts.slice(0, 2).join(', ');

    // Over ocean — use continent + ocean label
    if (data.continent) return `${data.continent} (Open Ocean)`;

    return `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
  } catch {
    return 'Unknown Location';
  }
}
