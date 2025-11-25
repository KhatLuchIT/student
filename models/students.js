// ✅ នាំចូលការភ្ជាប់ Database (Sequelize instance)
import { connection } from "../database/connection.js";

// ✅ នាំចូលប្រភេទទិន្នន័យ (Data Types) ពី Sequelize
//    ឧទាហរណ៍: STRING, INTEGER, DATE ជាប្រភេទ Column ក្នុង Database
import { DATE, INTEGER, STRING } from "sequelize";

// ✅ បង្កើត Model ឈ្មោះ 'Student'
//    => Sequelize នឹងបង្កើតតារាងឈ្មោះ "students" (ដោយបន្ថែម s ដោយស្វ័យប្រវត្តិ)
const Student = connection.define('student', {
    
    // 🆔 id (Primary Key)
    id: {
        type: INTEGER,          // ប្រភេទលេខ (int)
        autoIncrement: true,    // បន្ថែមលេខដោយស្វ័យប្រវត្តិ (1, 2, 3,...)
        primaryKey: true,       // ជា Primary Key
        allowNull: false        // មិនអាចទទេបានទេ
    },

    // 👤 name (ឈ្មោះសិស្ស)
    name: {
        type: STRING,           // ប្រភេទអក្សរ (VARCHAR)
        allowNull: false        // ត្រូវបញ្ចូលតម្លៃ
    },

    // 🚻 gender (ភេទ)
    gender: {
        type: STRING,           // អាចជា "Male" ឬ "Female"
        allowNull: false
    },

    // 🎂 dob (ថ្ងៃខែឆ្នាំកំណើត)
    dob: {
        type: DATE,             // ប្រភេទថ្ងៃខែឆ្នាំ (DATE)
        allowNull: false
    },

    // 🏫 faculty (មហាវិទ្យាល័យ ឬជំនាញ)
    faculty: {
        type: STRING,           // ឧទាហរណ៍: IT, Management, English...
        allowNull: false
    },
    // 🖼 image (Optional, URL or Base64 string)
    image: {
        type: STRING,        // ប្រភេទអក្សរ (VARCHAR)
        allowNull: true,     // អាចទទេបាន
        defaultValue: null   // Default គ្មានរូបភាព
    }
});

// ✅ Export Model ឲ្យអាចយកទៅប្រើនៅទីផ្សេង (ឧទាហរណ៍ Router)
export default Student;
