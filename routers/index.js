import express from "express";
import userRouter from "./userRouter.js";

const router = express.Router(); // สร้าง router กลาง
userRouter(router);// ใช้ userRouters

export default router;
