import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.connectionString);
    console.log("Kết nối database thành công");
  } catch (error) {
    console.error("Lỗi khi kết nối database");
    process.exit(1);
  }
};
