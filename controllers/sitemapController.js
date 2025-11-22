// import Hotel from '../models/Hotel.js';

// export const generateSitemap = async (req, res) => {
//   try {
//     // 1. Base URL (Frontend Domain)
//     const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

//     // 2. Fetch Published Hotels
//     const hotels = await Hotel.find({ isPublished: true })
//       .select('_id name city state location updatedAt');

//     // --- UNIQUE CITIES NIKALNA (Correct Logic) ---
//     const citySet = new Set();
//     const stateSet = new Set();

//     hotels.forEach(hotel => {
//       // Agar 'city' field hai, to use karein
//       if (hotel.city && hotel.city.trim()) {
//         citySet.add(hotel.city.trim());
//       }
//       // Fallback: Agar 'city' nahi hai par 'location' hai, to use city maane
//       // (Yeh step zaroori hai agar aapke purane hotels mein city missing hai)
//       else if (hotel.location && hotel.location.trim()) {
//          citySet.add(hotel.location.trim());
//       }

//       if (hotel.state && hotel.state.trim()) {
//         stateSet.add(hotel.state.trim());
//       }
//     });

//     // Set ko Array mein convert karein
//     const uniqueCities = Array.from(citySet).sort();
//     const uniqueStates = Array.from(stateSet).sort();

//     // 3. XML Header Start
//     let xml = `<?xml version="1.0" encoding="UTF-8"?>
//     <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

//     // A. STATIC PAGES
//     const staticPages = [
//       '',
//       '/about',
//       '/contact',
//       '/privacy-policy',
//       '/terms-and-conditions',
//       '/all-cities'
//     ];

//     staticPages.forEach(page => {
//       xml += `
//         <url>
//             <loc>${baseUrl}${page}</loc>
//             <changefreq>weekly</changefreq>
//             <priority>1.0</priority>
//         </url>`;
//     });

//     // B. CITY LISTING PAGES (Yeh ab sahi se aana chahiye)
//     uniqueCities.forEach(city => {
//       const encodedCity = encodeURIComponent(city);
//       xml += `
//         <url>
//             <loc>${baseUrl}/search-results?location=${encodedCity}</loc>
//             <changefreq>daily</changefreq>
//             <priority>0.9</priority>
//         </url>`;
//     });

//     // C. STATE LISTING PAGES
//     uniqueStates.forEach(state => {
//       const encodedState = encodeURIComponent(state);
//       xml += `
//         <url>
//             <loc>${baseUrl}/search-results?location=${encodedState}</loc>
//             <changefreq>weekly</changefreq>
//             <priority>0.8</priority>
//         </url>`;
//     });

//     // D. INDIVIDUAL HOTEL PAGES
//     hotels.forEach(hotel => {
//       xml += `
//         <url>
//             <loc>${baseUrl}/hotel/${hotel._id}</loc>
//             <lastmod>${new Date(hotel.updatedAt).toISOString()}</lastmod>
//             <changefreq>daily</changefreq>
//             <priority>0.7</priority>
//         </url>`;
//     });

//     // 4. XML Closer
//     xml += `</urlset>`;

//     // 5. Send XML Response
//     res.header('Content-Type', 'application/xml');
//     res.send(xml);

//   } catch (error) {
//     console.error("Sitemap Generation Error:", error);
//     res.status(500).send("Error generating sitemap");
//   }
// };






import Hotel from '../models/Hotel.js';
import City from '../models/City.js'; // 1. City Model Import Karein

export const generateSitemap = async (req, res) => {
    try {
        const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

        // --- FETCH DATA ---
        // 1. Saare Published Hotels fetch karein
        const hotels = await Hotel.find({ isPublished: true }).select('_id name city state location updatedAt');

        // 2. Saari Active Cities fetch karein (Aapke 1729 cities)
        const allCitiesDoc = await City.find({ isActive: true }).select('name');

        // --- COLLECT UNIQUE CITIES ---
        const citySet = new Set();
        const stateSet = new Set();

        // A. Master City List se cities add karein
        allCitiesDoc.forEach(cityDoc => {
            if (cityDoc.name) {
                citySet.add(cityDoc.name.trim());
            }
        });

        // B. Hotels se bhi cities add karein (backup ke liye)
        hotels.forEach(hotel => {
            if (hotel.city) citySet.add(hotel.city.trim());
            else if (hotel.location) citySet.add(hotel.location.trim()); 

            if (hotel.state) stateSet.add(hotel.state.trim());
        });

        // Sorted Arrays banayein
        const uniqueCities = Array.from(citySet).sort();
        const uniqueStates = Array.from(stateSet).sort();

        // --- GENERATE XML ---
        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
        xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

        // 1. Static Pages
        const staticPages = ['', '/about', '/contact', '/privacy-policy', '/terms-and-conditions', '/all-cities'];
        staticPages.forEach(page => {
            xml += `
  <url>
      <loc>${baseUrl}${page}</loc>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
  </url>`;
        });

        // 2. City Pages (1500+ city which will be included as All Cities are fetched from City model) 



        uniqueCities.forEach(city => {
            const encodedCity = encodeURIComponent(city);
            xml += `
  <url>
      <loc>${baseUrl}/search-results?location=${encodedCity}</loc>
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
  </url>`;
        });

        // 3. State Pages
        uniqueStates.forEach(state => {
            const encodedState = encodeURIComponent(state);
            xml += `
  <url>
      <loc>${baseUrl}/search-results?location=${encodedState}</loc>
      <changefreq>weekly</changefreq>
      <priority>0.8</priority>
  </url>`;
        });

        // 4. Hotel Detail Pages
        hotels.forEach(hotel => {
            xml += `
  <url>
      <loc>${baseUrl}/hotel/${hotel._id}</loc>
      <lastmod>${new Date(hotel.updatedAt).toISOString()}</lastmod>
      <changefreq>daily</changefreq>
      <priority>0.9</priority>
  </url>`;
        });

        xml += `\n</urlset>`;

        res.header('Content-Type', 'application/xml');
        res.send(xml);

    } catch (error) {
        console.error("Sitemap Error:", error);
        res.status(500).send("Error generating sitemap");
    }
};