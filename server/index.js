import express from "express";
import validator from "validator";
import bcrypt from "bcryptjs";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Server is running!");
});
app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
