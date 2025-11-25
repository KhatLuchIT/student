  // ✅ នាំចូល Express និង Router
  import express from "express";
  import { upload } from "../middleware/upload.js";

  // ✅ នាំចូលមុខងារ (Controller functions) ពី studentController.js
  import { 
    getStudents,        // ទាញសិស្សទាំងអស់
    getStudentById,     // ទាញសិស្សតាម ID
    createStudent,      // បង្កើតសិស្សថ្មី
    updateStudent,      // កែប្រែសិស្សតាម ID
    deleteStudent,      // លុបសិស្សតាម ID
    deleteAllStudents   // លុបសិស្សទាំងអស់
  } from "../controllers/studentController.js";

  // ✅ បង្កើត Router
  const router = express.Router();


  // ===========================================
  // 🔹 CRUD Routes
  // ===========================================

  // ✅ GET all students
  // method: GET
  // path: /students
  router.get("/", getStudents);

  // ✅ GET student by ID
  // method: GET
  // path: /students/:id
  // :id គឺ parameter ក្នុង URL (ឧ. /students/5)
  router.get("/:id", getStudentById);

  // ✅ CREATE student
  // method: POST
  // path: /students
  // req.body => ទិន្នន័យ JSON ដែល client ផ្ញើមក
  router.post("/", upload.single("image"), createStudent);

  // ✅ UPDATE student
  // method: PUT
  // path: /students/:id
  // ✅ ត្រូវបន្ថែម upload.single("image") ដូចក្នុង POST
  router.put("/:id", upload.single("image"), updateStudent);  
  // ✅ DELETE all students
  // method: DELETE
  // path: /students/all
  // លុបសិស្សទាំងអស់
  router.delete("/all", deleteAllStudents);

  // ✅ DELETE student by ID
  // method: DELETE
  // path: /students/:id
  // លុបសិស្សតាម ID
  router.delete("/:id", deleteStudent);


  // ✅ Export Router ដើម្បីប្រើនៅ app.js
  export default router;
