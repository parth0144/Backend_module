import express from "express";
import {config} from "dotenv";
import { connectDB,disconnectDB } from "./config/db.js";


//import routes
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";


config();
connectDB();

const app=express();

//body parsing middlewares-because node js and express cant handle json input by default
app.use(express.json());
app.use(express.urlencoded({extended:true})); 



//API routes
app.use("/movies",movieRoutes);
app.use("/auth",authRoutes);
app.use("/watchlist",watchlistRoutes);


const PORT=5001;

const server = app.listen(PORT,()=>{ //tells the server to listen from this port 
    console.log("Server running on PORT "+PORT); //after comma wala part is ki if it
                                                //listens it can display some message or 
                                                //do something
});


//unhandled rejection
process.on("unhandledRejection",(err)=>{
    console.error("Unhandled Rejection:",err);
    server.close(async ()=>{
        await disconnectDB();
        process.exit(1);
    });
});

//uncaught exception
process.on("uncaughtException",async (err)=>{
    console.error("Unhandled Exception:",err);
    await disconnectDB();
    process.exit(1);
});

//graceful shutdown

process.on("SIGTERM",async (err)=>{
    console.log("SIGTERM received, shutting down gracefully");
    server.close(async ()=>{
        await disconnectDB();
        process.exit(0);
    });
});
