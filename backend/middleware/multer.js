// // import multer from 'multer'

// // let storage = multer.diskStorage({
// //     destination:(req,file,cb)=>{
// //         cb(null,"./public")
// //     },
// //     filename:(req,file,cb)=>{
// //         cb(null,file.originalname)
// //     }
// // });

// // let upload = multer({storage})

// // export default upload

// // middleware/multer.js
// import multer from "multer";
// import path from "path";
// import fs from 'fs';
// import { fileURLToPath } from "url";

// // Get __dirname in ES module
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Set storage
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, "../uploads"));
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + "-" + file.originalname);
//   },
// });

// // Initialize upload
// const upload = multer({ storage: storage });

// export default upload;



// middlewares/multer.js
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Folder for temporary uploads
const tempUploadPath = 'tempUploads/';
if (!fs.existsSync(tempUploadPath)) {
    fs.mkdirSync(tempUploadPath);
}

// Storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, tempUploadPath); // Save to temp folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

export default upload;

