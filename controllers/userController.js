import userService from "../services/userService.js";
import mongoose from 'mongoose';

const userController = {
  // ดึงข้อมูลผู้ใช้ทั้งหมด
  getUser: async (req, res) => {
    try {
      const users = await userService.getAllUser();
      console.log(res.data);
      res.status(200).json({
        data: users,
        total: users.length,
      });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  },

  // ดึงข้อมูลผู้ใช้ตาม ID
  getUserbyId: async (req, res) => {
    try {
      // ตรวจสอบว่า id ที่ส่งมามีรูปแบบเป็น ObjectId หรือไม่
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: "Invalid user id" });
      }

      const user = await userService.getUserbyId(req.params.id);
      console.log(user);

      if (!user) {
        return res.status(404).json({ message: "User id not found" });
      }

      res.status(200).json(user);
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  },

  // สร้างผู้ใช้ใหม่
  createUser: async (req, res) => {
    try {
      const newUser = await userService.createUser(req.body);
      res.status(201).json(newUser);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  },

  // อัปเดตข้อมูลผู้ใช้ตาม ID
  updateUser: async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: "Invalid user id" });
      }

      const updatedUser = await userService.updateUser(req.params.id, req.body);
      
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json(updatedUser);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  },

  // ลบผู้ใช้ตาม ID
  deleteUser: async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: "Invalid user id" });
      }

      const deletedUser = await userService.deleteUser(req.params.id);
      
      if (!deletedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json({ message: "User deleted successfully" });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  }
};

export default userController;
