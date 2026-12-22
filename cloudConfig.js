const cloudinary = require('cloudinary').v2;  // ✅ always use .v2, even with v2 SDK
const { CloudinaryStorage } = require('multer-storage-cloudinary-v2');

cloudinary.config({
     cloud_name : process.env.CLOUD_NAME,
     api_key :process.env.CLOUD_API_KEY,
     api_secret :process.env.CLOUD_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  folder: 'wanderLust_DEV',
  allowed_Formats: ['jpg', 'png','jpeg'],
 
});

module.exports = {
    cloudinary,
    storage,
}
