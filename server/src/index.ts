import express from "express";
import http from "http";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { Server as SocketIOServer } from "socket.io";

import studentRequestRoutes from "./routes/studentRequestRoutes";
import registrarRequestRoutes from "./routes/registrarRequestRoutes";
import authRoutes from "./routes/authRoutes";

dotenv.config();

const app = express();
const server = http.createServer(app); // Create HTTP server

// --- SOCKET.IO SETUP ---
const origins = ["http://localhost:3000", process.env.CLIENT_URL].filter(
  (o): o is string => Boolean(o) // type guard removes undefined
);

const io = new SocketIOServer(server, {
  cors: {
    origin: origins, // now a string[]
    credentials: true,
    methods: ["GET", "POST"]
  },
});

io.on("connection", (socket) => {
  console.log(`🔌 New client connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// --- Middleware ---
app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// --- CORS ---
if (process.env.NODE_ENV !== "production") {
  console.warn("Development mode: allowing all origins");
  app.use(cors({ origin: true, credentials: true }));
} else {
  console.log("Allowed Origins:", origins);
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (origins.includes(origin)) {
          callback(null, true);
        } else {
          console.warn(`Blocked by CORS: ${origin}`);
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
      methods: ["GET", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
      optionsSuccessStatus: 204
    })
  );
}

//-----TEST-------
app.get("/test", (req, res) => {
  res.status(200).json({
    message: "Server is reachable!",
    timestamp: new Date().toISOString(),
  });
});

// --- ROUTES ---
app.use("/", studentRequestRoutes);
app.use("/registrar", registrarRequestRoutes);
app.use("/auth", authRoutes);

const port = Number(process.env.PORT) || 3001;
server.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});