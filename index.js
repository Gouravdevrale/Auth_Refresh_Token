import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import router from "./routes/auth.routes.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;
connectDB();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/auth",router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});