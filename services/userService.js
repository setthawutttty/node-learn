import User from "../models/userModel.js";

const userService = {
  getAllUser: async () => {
    return await User.find();
  },

  getUserbyId: async (id) => {
    return await User.findById(id);
  },

  createUser: async (userData) => {
    const user = new User(userData);
    return await user.save();
  },

  updateUser: async (id, userData) => {
    return await User.findByIdAndUpdate(id, userData, { new: true });
  },

  deleteUser: async (id) => {
    return await User.findByIdAndDelete(id);
  },
};

export default userService;
