import express from "express";
import dotenv from "dotenv";
import router from "./routers/index.js";
import conn from "./config/databaseConnect.js";

dotenv.config();

const app = express();
const port = process.env.PORT;
app.use(express.json());

conn(); // ฟังชั่นเชื่อมต่อ ฐานข้อมูล
app.use(router); // ใช้ router กลาง

/** 
 * รับเซิฟเวอร์ ที่ 3000
 */
app.listen(port, () => {
  console.log(`is port====> :${port}`);
});
