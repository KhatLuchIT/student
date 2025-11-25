// // ==============================
// // ✅ Import Modules
// // ==============================
// import express from "express";
// import { config } from "dotenv";
// import { connection } from "./database/connection.js";
// import routerStudent from "./routers/studentRoutes.js";  // ✅ ចំណាំ case-sensitive + .js
// import routerProduct from "./routers/productRoutes.js";
// import path from "path";
// import cors from "cors";
// import { fileURLToPath } from "url";
// import fs from "fs";
// import os from "os";

// // ==============================
// // ✅ Set __dirname for ES Modules
// // ==============================
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // ==============================
// // ✅ Load environment variables
// // ==============================
// config();

// // ==============================
// // ✅ Create Express App
// // ==============================
// const app = express();

// // ==============================
// // ✅ Enable CORS
// // ==============================
// app.use(cors({
//   origin: '*',
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   allowedHeaders: ['Content-Type']
// }));

// // ==============================
// // ✅ Set PORT
// // ==============================
// const port = process.env.PORT || 5000;

// // ==============================
// // ✅ Middleware
// // ==============================
// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // ==============================
// // ✅ Router
// // ==============================
// app.use("/students", routerStudent);
// app.use("/products", routerProduct);

// // ==============================
// // ✅ Start Server
// // ==============================
// const startServer = async () => {
//   try {
//     await connection.authenticate();
//     console.log("✅ Database connected successfully!");
//     await connection.sync({ alter: true });

//     app.listen(port, '0.0.0.0', () => {
//       const networkInterfaces = os.networkInterfaces();
//       const addresses = [];

//       for (const name of Object.keys(networkInterfaces)) {
//         for (const net of networkInterfaces[name]) {
//           if (net.family === "IPv4" && !net.internal) {
//             addresses.push(net.address);
//           }
//         }
//       }

//       console.log("🚀 Server is running on:");
//       console.log(`   ➜ Local:   http://localhost:${port}`);
//       addresses.forEach(ip => console.log(`   ➜ Network: http://${ip}:${port}`));
//     });

//   } catch (error) {
//     console.error("❌ Failed to start server:", error);
//   }
// };

// startServer();



// ==========================================================================================

import express from "express";
import { config } from "dotenv";
import { connection } from "./database/connection.js";
import routerStudent from "./routers/studentRoutes.js";
import routerProduct from "./routers/productRoutes.js";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

// Setup dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env
config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/students", routerStudent);
app.use("/products", routerProduct);

// Export for Vercel
export default app;
