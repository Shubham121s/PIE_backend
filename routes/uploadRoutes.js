import express from 'express';
import multer from 'multer';
import { storage } from '../config/cloudinary.js'; 
const router = express.Router();

// 2. Initialize multer with the Cloudinary storage engine
const upload = multer({ storage });

// 3. The upload route remains the same, but the logic inside changes slightly
router.post('/', upload.single('image'), (req, res) => {
  
  if (!req.file) {
    return res.status(400).send({ message: 'No file uploaded.' });
  }

  res.status(200).send({
    message: 'Image uploaded successfully to Cloudinary',
    image: req.file.path, 
  });
});

export default router;