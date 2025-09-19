import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectionString = process.env.CONNECTION_STRING;//Khai báo connection string
//Khởi tạo kết nối MongoDB
class Database {
  private static instance: Database;
  private constructor() {
    this.connect();
  }
//Kết nối MongoDB
  private connect(): void {
    mongoose.set("debug", true);//Bật debug
    mongoose.set("debug", { color: true });//Bật color

    if (!connectionString) {
      throw new Error("MongoDB connection string is not defined.");//Ném error nếu không có connection string
    }
    mongoose
      .connect(connectionString.toString())//Kết nối MongoDB
      .then(() => console.log("Connected MongoDB Successfully!"))//Kết nối thành công
      .catch((err) => console.log("Connected MongoDB Failed"));//Kết nối thất bại
  }
//Lấy instance của Database
  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
}
//Gán instance của Database
const instanceMongoDB = Database.getInstance();
export default instanceMongoDB;
