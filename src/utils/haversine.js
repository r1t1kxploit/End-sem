const R = 6371; // Earth's radius in km 

/**
 * Calculate speed in km/h using the Haversine formula.
 * Adapted from user provided snippet.
 */
export function calculateSpeed(pos1, pos2, timeDiffSeconds) {
  if (!pos1 || !pos2 || timeDiffSeconds <= 0) return 0;

  const toRad = (deg) => deg * (Math.PI / 180);
  
  // Map our data properties (latitude/longitude) to the formula's expectation (lat/lng)
  const p1 = { lat: parseFloat(pos1.latitude), lng: parseFloat(pos1.longitude) };
  const p2 = { lat: parseFloat(pos2.latitude), lng: parseFloat(pos2.longitude) };

  const dLat = toRad(p2.lat - p1.lat);
  const dLon = toRad(p2.lng - p1.lng); 

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(p1.lat)) * Math.cos(toRad(p2.lat)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2); 

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // distance in km 
  
  const speedKmh = (distance / timeDiffSeconds) * 3600;
  
  return Math.round(speedKmh); // Round for cleaner display
}

/**
 * Helper to calculate distance only
 */
export function calculateDistance(pos1, pos2) {
  if (!pos1 || !pos2) return 0;
  const toRad = (deg) => deg * (Math.PI / 180);
  const p1 = { lat: parseFloat(pos1.latitude), lng: parseFloat(pos1.longitude) };
  const p2 = { lat: parseFloat(pos2.latitude), lng: parseFloat(pos2.longitude) };

  const dLat = toRad(p2.lat - p1.lat);
  const dLon = toRad(p2.lng - p1.lng); 

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(p1.lat)) * Math.cos(toRad(p2.lat)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2); 

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
