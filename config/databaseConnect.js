import mongoose from "mongoose";

// ฟังก์ชันเชื่อมต่อฐานข้อมูล MongoDB
const conn = async () => {
  await mongoose
    .connect(process.env.MONGO_URL)
    .then((res) => {
      console.log("Conn Success!!");
    })
    .catch((e) => {
      console.log("False to Conn!!", e);
      process.exit(1);
    });
};

export default conn;
