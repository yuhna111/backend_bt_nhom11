import dotenv from "dotenv";
import app from "./src/app.js";
import { testConnection } from "./src/config/database.js";

dotenv.config();

const PORT = Number(process.env.PORT || 5000);

async function bootstrap() {
  try {
    await testConnection();
    console.log("✅ Connected to MySQL database");
  } catch (error) {
    console.error("❌ Cannot connect to MySQL database");
    console.error("   Check backend/.env and run backend/database/schema.sql first.");
    console.error(error.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Backend server is running at http://localhost:${PORT}`);
  });
}

bootstrap();
