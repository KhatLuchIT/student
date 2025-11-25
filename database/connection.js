// ✅ នាំចូល (Import) Module ត្រូវប្រើ
import { Sequelize } from "sequelize";  // Sequelize ជា ORM សម្រាប់ភ្ជាប់និងគ្រប់គ្រង Database
import { config } from "dotenv";        // dotenv ប្រើសម្រាប់អានតម្លៃពី .env file

// ✅ បង្ហាញថា dotenv ត្រូវអាន file .env
config(); // ការហៅ function នេះនឹងអាន environment variables ពី file .env ទាំងអស់

// ✅ ទាញតម្លៃចេញពី .env file
const dbName = process.env.DBNAME;         // ឈ្មោះ Database
const dbUser = process.env.DBUSER;         // Username សម្រាប់ភ្ជាប់ Database
const dbPassword = process.env.DBPASSWORD; // Password សម្រាប់ user នោះ
const host = process.env.HOST;             // ឈ្មោះ host (ឧ. localhost)
const dialect = process.env.DIALECT;       // ប្រភេទ DB (mysql, postgres, sqlite, mssql)

// ✅ បង្ហាញ dialect ដើម្បី debug (មើលថា .env អានត្រឹមត្រូវទេ)
console.log("Dialect from env:", dialect);

// ✅ បង្កើត object connection សម្រាប់ភ្ជាប់ទៅ Database
export const connection = new Sequelize(
  dbName,        // ឈ្មោះ Database
  dbUser,        // Username
  dbPassword,    // Password
  {
    host: host,       // Host (ឧ. localhost)
    dialect: dialect, // ប្រភេទ Database (mysql/postgres/sqlite/mssql)
    logging: false,   // បិទការបង្ហាញ SQL Query ក្នុង console
  }
);

