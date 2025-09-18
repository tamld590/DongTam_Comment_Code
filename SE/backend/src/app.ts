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
    origin: true,
    credentials: true,
  })
);// middleware cors
app.use(morgan("combined"));// middleware morgan
app.use(helmet());// middleware helmet
app.use(compression());// middleware compression
app.use(express.json());// middleware express json
app.use(express.urlencoded({ extended: true }));// middleware express urlencoded

// init routes
app.use("/v1/api", router);// đường dẫn router mặc định tới các endpoint
app.use("/static", express.static(path.join(process.cwd(), "public")));// đường dẫn static

app.listen(Number(port), "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);// in ra thông tin file
});

export default app;
