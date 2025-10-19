// import { v2 as cloudinary } from 'cloudinary';
// import { CloudinaryStorage } from 'multer-storage-cloudinary';
// import dotenv from 'dotenv';

// dotenv.config();

// // Your credentials configuration is correct
// cloudinary.config({ 
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
//   api_key: process.env.CLOUDINARY_API_KEY, 
//   api_secret: process.env.CLOUDINARY_API_SECRET 
// });

// // Configure Multer to use Cloudinary for storage
// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     // You can dynamically set the folder in your route if you want
//     folder: 'PIE_UPLOADS', 
    
//     // --- THIS IS THE UPDATE ---
//     // Added PDF and DOC formats to the allowed list
//     allowed_formats: ['jpeg', 'png', 'jpg', 'pdf', 'doc', 'docx'],
    
//     // This tells Cloudinary to automatically detect the file type (image, video, raw file)
//     resource_type: 'auto'
//   },
// });

// export { cloudinary, storage };





import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// ✅ Configure Cloudinary credentials
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

// ✅ Configure Multer to use Cloudinary for storage
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    // Check file type (image or document)
    const isImage = file.mimetype.startsWith('image/');

    return {
      folder: 'PIE_UPLOADS',
      allowed_formats: ['jpeg', 'png', 'jpg', 'pdf', 'doc', 'docx'],

      // ⚡ This is the key line:
      // If it's not an image, store it as a "raw" file
      resource_type: isImage ? 'image' : 'raw',
    };
  },
});

export { cloudinary, storage };
