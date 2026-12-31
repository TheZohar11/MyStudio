import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import usersRouter from "./routes/users.js";
import refreshRouter from "./routes/refresh.js";
import { connectDB } from "./config/db.js";
import loginRouter from "./routes/login.js";
import logoutRouter from "./routes/logout.js";
import getUserInfo from "./routes/getUserInfo.js";
import getClasses from "./routes/schedule.js";

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.use("/users/refresh", refreshRouter);
app.use("/users/login", loginRouter);
app.use("/users/logout", logoutRouter);
app.use("/users/me", getUserInfo);
app.use("/users", usersRouter);
app.use("/schedule", getClasses);

const PORT = 3000;

try {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
  });
} catch (e) {
  console.error("Failed to start server:", e);
  process.exit(1);
}
