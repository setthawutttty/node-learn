import userController from "../controllers/userController.js";

// ฟังก์ชันกำหนดเส้นทางผู้ใช้
function userRouter(items) {
  items.get("/users", userController.getUser);
  items.get("/users/:id", userController.getUserbyId);
  items.post("/users", userController.createUser);
  items.put("/users/:id", userController.updateUser);
  items.delete("/users/:id", userController.deleteUser);
}

export default userRouter;
