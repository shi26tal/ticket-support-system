import express, { Request, Response } from "express";
import { config } from "dotenv";
import cors from "cors";

import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import categoryRouter from "./routes/categoryRoutes.js";
import ticketRouter from "./routes/ticketRoutes.js";
import cookieParser from "cookie-parser";

import { connectDB, disconnectDB } from "./config/db.js";

config();
const app = express();


// This setting allows your React frontend to send cookies and receive cookies from your Express backend, provided the frontend requests also use credentials.
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
)

app.use(express.json());
app.use(cookieParser());

// app.get("/", (req: Request, res: Response) => {
//   res.json({ message: "spport ticket api is running" });
// });

app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/admin", adminRouter);
app.use("/categories", categoryRouter);
app.use("/tickets", ticketRouter);

const PORT = process.env.PORT;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`server is running in : ${PORT}`);
  });
};

startServer();

// signal used to ask a process to terminate
// SIGINT - press ctrl + c in terminal
// SIGTERM - a process manager, deployment platform or OS ask your server to stop
process.on("SIGINT", async () => {
  await disconnectDB();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectDB();
  process.exit(0);
});
