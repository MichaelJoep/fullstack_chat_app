import express from "express";

import authRoutes from "./routes/authRoutes";
import chatRoutes from "./routes/chatRoutes";
import messageRoutes from "./routes/messageRoutes";
import userRoutes from "./routes/userRoutes";
import cors from "cors";


const app = express();
//middleware

app.use(express.json());
app.use(cors());


//health mock 
app.get("/", (_req, res) => {
 res.status(200).json({
     success: true,
     message: "Chat App API running!"
 })
});

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/chats", chatRoutes);
app.use("/api/v1/messages", messageRoutes);
app.use("api/v1/users", userRoutes);


export default app;