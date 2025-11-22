import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import connectDB from "./config/db.js";
import routes from "./routes/index.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import uploadRoutes from './routes/uploadRoutes.js';
import sitemapRoutes from './routes/sitemapRoutes.js';


dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());
app.use("/api", routes);
app.use('/', sitemapRoutes);
app.use(errorMiddleware);

app.use('/api/upload', uploadRoutes);

connectDB();

// default route
app.get("/", (req, res) => {
  res.send("Welcome to PIE HOTEL!");
})

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});


