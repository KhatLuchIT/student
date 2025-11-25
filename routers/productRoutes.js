// ✅ នាំចូល Express និង Router
import express from "express";
import { upload } from "../middleware/upload.js";

// ✅ នាំចូលមុខងារ (Controller functions) ពី productController.js
import { 
  getProducts,        // ទាញផលិតផលទាំងអស់
  getProductById,     // ទាញផលិតផលតាម ID
  createProduct,      // បង្កើតផលិតផលថ្មី
  updateProduct,      // កែប្រែផលិតផលតាម ID
  deleteProduct,      // លុបផលិតផលតាម ID
  deleteAllProducts   // លុបផលិតផលទាំងអស់
} from "../controllers/productController.js";

// ✅ បង្កើត Router
const router = express.Router();

// ===========================================
// 🔹 CRUD Routes
// ===========================================

// ✅ GET all products
// method: GET
// path: /products
router.get("/", getProducts);

// ✅ GET product by ID
// method: GET
// path: /products/:id
router.get("/:id", getProductById);

// ✅ CREATE product
// method: POST
// path: /products
// req.body => ទិន្នន័យ JSON ដែល client ផ្ញើមក
router.post("/", upload.single("image"), createProduct);

// ✅ UPDATE product
// method: PUT
// path: /products/:id
router.put("/:id", upload.single("image"), updateProduct);

// ✅ DELETE all products
// method: DELETE
// path: /products/all
router.delete("/all", deleteAllProducts);

// ✅ DELETE product by ID
// method: DELETE
// path: /products/:id
router.delete("/:id", deleteProduct);

// ✅ Export Router ដើម្បីប្រើនៅ app.js
export default router;
