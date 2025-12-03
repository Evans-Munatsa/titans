import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import bodyParser from "body-parser";



// Middlewares
dotenv.config();
const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// Health check
app.get("/", (req, res) => {
  res.json({ message: "Muve Backend API running..." });
});


const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});