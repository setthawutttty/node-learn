import mongoose from "mongoose";

// สร้าง Schema สำหรับ User
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});

// สร้าง Model จาก Schema
const UserModel = mongoose.model("Users", userSchema);

export default UserModel;
