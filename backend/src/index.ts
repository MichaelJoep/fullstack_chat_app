// import dotenv from "dotenv";
import "dotenv/config";

// dotenv.config();

import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import app from "./app";
import {connectDB} from "./config/database";


const PORT = process.env.PORT || 4000;


//start server only if DB is connected

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    } catch (error) {
        console.error("Failed to start server", error);
        process.exit(1);
    }
}

startServer();