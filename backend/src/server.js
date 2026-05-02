import "dotenv/config";  
import cors from "cors";
import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

const app = express();

app.use(
  cors({
      origin:"http://localhost:5173"
  })
);
//middleware
app.use(express.json()); //this middleware will parse json body
app.use(rateLimiter);


// simple custom middleware
// app.use((req,res,next) =>{
//   console.log(`req methon is ${req.method} req URL is ${req.url}`)
//     next();
// });
app.use("/api/notes", notesRoutes);

connectDB().then(() =>{
  app.listen(5001, () => {
    console.log("Server started on PORT: 5001");
  });
});
