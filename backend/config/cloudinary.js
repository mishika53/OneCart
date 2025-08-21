// import { v2 as cloudinary } from 'cloudinary';
// import fs from 'fs'
// const uploadOnCloudinary = async (filePath) => {

//     cloudinary.config({ 
//         cloud_name: process.env.CLOUDINARY_NAME, 
//         api_key: process.env.CLOUDINARY_APIKEY, 
//         api_secret: process.env.CLOUDINARY_APISECRET // Click 'View API Keys' above to copy your API secret
//     });
//     try{

//     if(!filePath)
//     {
//         return null;

//     }

//     const uploadResult = await cloudinary.uploader
//        .upload(filePath)
//        fs.unlinkSync(filePath)
//        return uploadResult.secure_url
// }
// catch(error)
// {
//     fs.unlinkSync(filePath)
//     console.log(error)
// }
// }

// export default uploadOnCloudinary


import cloudinary from 'cloudinary';
import fs from 'fs';

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_APIKEY,
  api_secret: process.env.CLOUDINARY_APISECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const result = await cloudinary.v2.uploader.upload(localFilePath, {
      resource_type: "image",
    });

    fs.unlinkSync(localFilePath); // remove local file after upload
    return result.secure_url;     // or return whole result if needed
  } catch (error) {
    fs.unlinkSync(localFilePath);
    return null;
  }
};

export default uploadOnCloudinary;
