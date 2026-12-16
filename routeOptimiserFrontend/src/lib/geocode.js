// Address lookup through OpenStreetMap's free Nominatim service (no API key needed).
// Usage policy: at most 1 request per second, https://operations.osmfoundation.org/policies/nominatim/
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

/** Returns { lat, lon, country } for the best match, or null if nothing matches. */
export async function geocode(address) {
  const params = new URLSearchParams({
    q: address,
    format: "jsonv2",
    limit: "1",
    addressdetails: "1",
    "accept-language": "en",
  });
  const response = await fetch(`${NOMINATIM_URL}?${params}`);
  if (!response.ok) {
    throw new Error(`Address lookup failed (HTTP ${response.status})`);
  }
  const results = await response.json();
  if (results.length === 0) return null;
  const { lat, lon, address: parts = {} } = results[0];
  return { lat: Number(lat), lon: Number(lon), country: parts.country || "" };
}
