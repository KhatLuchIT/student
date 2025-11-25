  // ✅ នាំចូល Model Student (ដែលភ្ជាប់ទៅតារាង students នៅក្នុង Database)
  import Student from "../models/students.js";


  // ===========================================
  // 🟢 READ: ទាញយកសិស្សទាំងអស់
  // ===========================================
  export const getStudents = async (req, res) => {
    try {
      // 🔹 យកទិន្នន័យសិស្សទាំងអស់ពី Database
      const students = await Student.findAll();

      // 🔹 ត្រឡប់តម្លៃជាវិជ្ជមាន (status 200)
      res.status(200).json(students);
    } catch (err) {
      // 🔴 ប្រសិនបើមានកំហុស
      res.status(500).json({
        message: "Error fetching students",
        error: err.message,
      });
    }
  };


  // ===========================================
  // 🟢 READ BY ID: ទាញយកសិស្សតាម ID
  // ===========================================
  export const getStudentById = async (req, res) => {
    try {
      // 🔹 req.params.id => យកលេខ ID ពី URL (ឧ. /students/1)
      const student = await Student.findByPk(req.params.id);

      // 🔹 បើរកមិនឃើញ ID នោះ
      if (!student) return res.status(404).json({ message: "Student not found" });

      // 🔹 បើរកឃើញ => ត្រឡប់ student តែមួយ
      res.status(200).json(student);
    } catch (err) {
      res.status(500).json({
        message: "Error fetching student",
        error: err.message,
      });
    }
  };

  // ===========================================
  // 🟢 CREATE: បង្កើតសិស្សថ្មី
  // ===========================================
  export const createStudent = async (req, res) => {
    try {
      const { name, gender, dob, faculty } = req.body;

      // ✅ កែទីនេះ — មិនដាក់ "/" ខាងមុខទេ
      const imagePath = req.file ? `uploads/${req.file.filename}` : null;

      const newStudent = await Student.create({
        name,
        gender,
        dob,
        faculty,
        image: imagePath,
      });

      res.status(201).json({
        message: "Student created successfully",
        data: newStudent,
      });
    } catch (err) {
      res.status(500).json({
        message: "Failed to create student",
        error: err.message,
      });
    }
  };



  // ===========================================
  // 🟢 UPDATE: កែប្រែព័ត៌មានសិស្សតាម ID
  // ===========================================
  export const updateStudent = async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);

      // 🔹 Prepare data from body
      const data = { ...req.body };

      // ✅ បើមានរូបភាពថ្មី
      if (req.file) {
        // កែទីនេះ: បន្ថែម path "uploads/"
        data.image = `uploads/${req.file.filename}`;
      }

      // 🔹 Update student by ID
      const [updated] = await Student.update(data, { where: { id } });

      if (updated === 0)
        return res.status(404).json({ message: "Student not found" });

      // 🔹 Get updated student info
      const updatedStudent = await Student.findByPk(id);

      // ✅ ត្រឡប់ JSON response
      res.status(200).json({
        message: "Student updated successfully",
        data: updatedStudent,
      });
    } catch (err) {
      res.status(500).json({
        message: "Failed to update student",
        error: err.message,
      });
    }
  };




  // ===========================================
  // 🟢 DELETE ALL: លុបសិស្សទាំងអស់
  // ===========================================
  export const deleteAllStudents = async (req, res) => {
    try {
      // 🔹 1. ទាញសិស្សទាំងអស់មុនលុប
      const students = await Student.findAll({
        attributes: ['id', 'name'] // បង្ហាញតែ ID និង Name
      });

      // 🔹 បើមិនមានសិស្សទេ
      if (students.length === 0) {
        return res.status(404).json({ message: "No students found to delete ❌" });
      }

      // 🔹 2. បន្ទាប់មកលុបសិស្សទាំងអស់
      await Student.destroy({ where: {}, truncate: true });

      // 🔹 3. ត្រឡប់សារជោគជ័យ និងបង្ហាញចំនួន និងឈ្មោះសិស្ស
      res.status(200).json({
        message: `All students deleted successfully ✅`,
        deletedCount: students.length,
        deletedStudents: students  // list of {id, name}
      });

    } catch (err) {
      res.status(500).json({
        message: "Failed to delete all students",
        error: err.message,
      });
    }
  };


  // ===========================================
  // 🟢 DELETE BY ID: លុបសិស្សតាម ID
  // ===========================================
  export const deleteStudent = async (req, res) => {
    try {
      const id = req.params.id;

      // 🔹 1. រកសិស្សតាម ID មុនសិន
      const student = await Student.findByPk(id);

      // 🔹 បើរកមិនឃើញសិស្សនោះ
      if (!student)
        return res.status(404).json({ message: `Student with ID ${id} not found ❌` });

      // 🔹 2. រកឈ្មោះសិស្សសម្រាប់បង្ហាញ
      const studentName = student.name;

      // 🔹 3. លុបសិស្សពី Database
      await Student.destroy({ where: { id } });

      // 🔹 4. ត្រឡប់សារជោគជ័យ និងបង្ហាញ ID + Name
      res.status(200).json({
        message: `Student deleted successfully ✅`,
        deletedStudent: {
          id: id,
          name: studentName
        }
      });

    } catch (err) {
      res.status(500).json({
        message: "Failed to delete student",
        error: err.message,
      });
    }
  };
