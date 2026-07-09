import express, { Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";

const corsOptions = {
    origin: process.env.CORS_ORIGIN || "http://localhost:5173"
};

// ROUTE_IMPORTS_START
import chatRoutes from "./routes/chat.route.js";
import { rateLimit } from "./middleware.js";
// ROUTE_IMPORTS_END

// Initialize Express app
const app = express();
app.set('trust proxy', true); 
app.use(cors(corsOptions));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// HTTP request logger
app.use(morgan("dev"));

app.use(rateLimit);
// Routes
app.get("/", (_req: Request, res: Response) => {
  res.json({ ping: "pong" });
});

// ROUTE_USES_START
app.use("/api/chat", chatRoutes);
// ROUTE_USES_END

export default app;
