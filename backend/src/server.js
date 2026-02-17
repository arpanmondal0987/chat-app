
import dotenv from "dotenv";
dotenv.config();



import express from "express";

import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
import { connectDB } from "./lib/db.js";



const app = express();

const PORT =process.env.PORT || 3000;

app.use(express.json())//req.body 

app.use("/api/auth",authRoutes);
app.use("/api/message",messageRoutes);

app.listen(PORT,()=>{
  console.log("server is running on port "+PORT);
  connectDB();
});

