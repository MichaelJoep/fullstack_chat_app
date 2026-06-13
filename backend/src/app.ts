import express from "express";


const app = express();
//middleware


//health mock 
app.get("/", (_req, res) => {
 res.status(200).json({
     success: true,
     message: "Chat App API running!"
 })
});


export default app;