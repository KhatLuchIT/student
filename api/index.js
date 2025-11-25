import app from "../app.js";
import { connection } from "../database/connection.js";

export default async function handler(req, res) {
  try {
    await connection.authenticate();
    await connection.sync();
  } catch (error) {
    console.error("DB Error:", error);
  }

  return app(req, res);
}
