import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectionString = "mongodb://localhost:27017/REDI-MIT/REDI-MIT-DEV";

class Database {
  private static instance: Database;
  private constructor() {
    this.connect();
  }

  private connect(): void {
    mongoose.set("debug", true);
    mongoose.set("debug", { color: true });

    if (!connectionString) {
      throw new Error("MongoDB connection string is not defined.");
    }
    mongoose
      .connect(connectionString.toString())
      .then(() => console.log("Connected MongoDB Successfully!"))
      .catch((err) => console.log("Connected MongoDB Failed"));
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
}

const instanceMongoDB = Database.getInstance();
export default instanceMongoDB;
