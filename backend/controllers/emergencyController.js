const axios = require("axios");

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const PLACES_API = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";

/**
 * Generic helper to query Google Places nearby search.
 */
const fetchNearbyPlaces = async (lat, lng, type, keyword, radius = 5000) => {
  if (!GOOGLE_MAPS_API_KEY) {
    throw Object.assign(new Error("Google Maps API key not configured."), { statusCode: 503 });
  }

  const response = await axios.get(PLACES_API, {
    params: {
      location: `${lat},${lng}`,
      radius,
      type,
      keyword,
      key: GOOGLE_MAPS_API_KEY,
    },
  });

  const { status, results } = response.data;
  if (status !== "OK" && status !== "ZERO_RESULTS") {
    throw new Error(`Google Maps error: ${status}`);
  }

  return results.slice(0, 10).map((p) => ({
    name: p.name,
    address: p.vicinity,
    rating: p.rating || null,
    isOpen: p.opening_hours?.open_now ?? null,
    location: p.geometry.location,
    placeId: p.place_id,
    mapsUrl: `https://www.google.com/maps/place/?q=place_id:${p.place_id}`,
  }));
};

// GET /api/emergency/hospitals?lat=&lng=&radius=
exports.getNearbyHospitals = async (req, res, next) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: "lat and lng query params are required." });
    }

    const hospitals = await fetchNearbyPlaces(lat, lng, "hospital", "hospital emergency", Number(radius));
    res.status(200).json({ success: true, count: hospitals.length, data: hospitals });
  } catch (error) {
    next(error);
  }
};

// GET /api/emergency/police?lat=&lng=
exports.getNearbyPolice = async (req, res, next) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: "lat and lng query params are required." });
    }

    const stations = await fetchNearbyPlaces(lat, lng, "police", "police station", Number(radius));
    res.status(200).json({ success: true, count: stations.length, data: stations });
  } catch (error) {
    next(error);
  }
};

// GET /api/emergency/ambulance?lat=&lng=
exports.getNearbyAmbulance = async (req, res, next) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: "lat and lng query params are required." });
    }

    const services = await fetchNearbyPlaces(lat, lng, "hospital", "ambulance emergency services", Number(radius));
    res.status(200).json({ success: true, count: services.length, data: services });
  } catch (error) {
    next(error);
  }
};

// GET /api/emergency/pharmacy?lat=&lng=
exports.getNearbyPharmacy = async (req, res, next) => {
  try {
    const { lat, lng, radius = 3000 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: "lat and lng query params are required." });
    }

    const pharmacies = await fetchNearbyPlaces(lat, lng, "pharmacy", "pharmacy drugstore", Number(radius));
    res.status(200).json({ success: true, count: pharmacies.length, data: pharmacies });
  } catch (error) {
    next(error);
  }
};
