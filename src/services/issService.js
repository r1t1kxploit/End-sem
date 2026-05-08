const ISS_LOCATION_URL = import.meta.env.VITE_ISS_LOCATION_URL || 'https://api.open-notify.org/iss-now.json';
const PEOPLE_URL       = import.meta.env.VITE_ISS_BASE_URL 
  ? import.meta.env.VITE_ISS_BASE_URL.replace('http:', 'https:').split('?')[0] 
  : 'https://api.open-notify.org/astros.json';

/** Fetch current ISS position */
export async function fetchISSPosition() {
  try {
    const res = await fetch(ISS_LOCATION_URL);
    if (!res.ok) throw new Error(`ISS API error: ${res.status}`);
    const data = await res.json();
    return {
      latitude:  parseFloat(data.iss_position.latitude),
      longitude: parseFloat(data.iss_position.longitude),
      timestamp: Date.now(),
    };
  } catch (err) {
    console.error('ISS Position Fetch Error:', err);
    throw err;
  }
}

/** Fetch people currently in space */
export async function fetchPeopleInSpace() {
  try {
    const res = await fetch(PEOPLE_URL);
    if (!res.ok) throw new Error(`Astros API error: ${res.status}`);
    const data = await res.json();
    return {
      number: data.number,
      people: data.people, // [{ name, craft }]
    };
  } catch (err) {
    console.error('People in Space Fetch Error:', err);
    throw err;
  }
}
