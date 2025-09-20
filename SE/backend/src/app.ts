import compression from "compression";
import express, { Application } from "express";
import helmet from "helmet";
import morgan from "morgan";
import "./dbs/init.mongodb";
import cors from "cors";
import router from "./routes/index";
import configMongo from "./configs/config.mongo";
const { port } = configMongo.app;
import path from "path";
import dotenv from "dotenv";
const app: Application = express();
dotenv.config();

// Middleware

app.use(
  cors({
    origin: true,//Cho phép request từ bất kỳ origin nào
    credentials: true,//Cho phép gửi cookie cùng request
  })
);
app.use(morgan("combined"));//Log request
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// init routes
app.use("/v1/api", router);//Khai báo route API
app.use("/static", express.static(path.join(process.cwd(), "public")));//Khai báo route static

app.listen(Number(port), "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);//In ra port đang chạy
});

export default app;
