// middleware/upload.js
import multer from "multer";
import path from "path";
import fs from "fs";

// ✅ បង្កើត folder ប្រសិនបើមិនមាន
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp|heic/;
  const ext = path.extname(file.originalname).toLowerCase();
  const mimeOK = allowed.test(file.mimetype);
  const extOK = allowed.test(ext);

  if (mimeOK && extOK) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpg, png, webp, etc.)"), false);
  }
};

// const fileFilter = (req, file, cb) => {
//   console.log("📸 MIME type received:", file.mimetype);
//   cb(null, true);
// };


export const upload = multer({ storage, fileFilter });
