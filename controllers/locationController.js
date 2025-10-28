import axios from "axios";
import Location from "../models/location.model.js";


const MAPTILER_API_KEY = process.env.MAPTILER_API_KEY;



export const searchLocation = async (req, res, next) => {
  try {
   
    if (!MAPTILER_API_KEY) {
      throw new Error("MapTiler API key not configured on server.");
    }

    const { query } = req.query;
    if (!query) return res.status(400).json({ message: "Query is required" });

    
    const existing = await Location.find({ 
      address: { $regex: query, $options: "i" } 
    }).limit(10);
    
    
    if (existing.length > 0) {
      return res.json({ source: "db_cache", results: existing });
    }

   
    const response = await axios.get(
      `https://api.maptiler.com/geocoding/${encodeURIComponent(query)}.json?key=${MAPTILER_API_KEY}&autocomplete=true&limit=10`
    );

    
    const results = response.data.features.map((f) => {
      let locationType = "city"; // Default
      if (f.place_type.includes("airport")) locationType = "airport";
      if (f.place_type.includes("train_station")) locationType = "station";

      return {
        address: f.place_name || f.place_name_en || f.text,
        lat: f.center[1],
        lng: f.center[0],
        type: locationType
      };
    });

    
    if (results.length > 0) {
      await Location.insertMany(results, { ordered: false }).catch(err => {
         
        console.log("Caching error (likely duplicate):", err.message);
      });
    }

   
    res.json({ source: "maptiler_api", results });
  } catch (err) {
    console.error("❌ MapTiler Search Error:", err.message);
    next(err);
  }
};

/**
 * @desc    Sirf Airports search karein
 * @route   GET /api/locations/search-airports
 * @access  Public
 */
export const searchAirports = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query || query.length < 2) return res.json([]);

    const airports = await Location.find({
      type: "airport",
      address: { $regex: query, $options: "i" }
    }).limit(10);

    res.json(airports);
  } catch (err) {
    console.error("Airport Search Error:", err.message);
    next(err);
  }
};

/**
 * @desc    Admin manually naya location add karein
 * @route   POST /api/locations
 * @access  Private (Admin)
 */
export const addLocation = async (req, res, next) => {
  try {
    const { address, lat, lng, type } = req.body; 

    if (!address || !lat || !lng) {
      return res.status(400).json({ message: "address, lat & lng are required" });
    }

    const exists = await Location.findOne({ address });
    if (exists) {
      return res.status(409).json({ message: "Location already exists", location: exists });
    }

    const newLocation = await Location.create({ address, lat, lng, type });
    return res.status(201).json({ message: "Location added", location: newLocation });
  } catch (err) {
    next(err);
  }
};