import { Router } from "express";
import { getUsersCollection } from "../config/db.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import { createTokens, hashToken, REFRESH_TOKEN_MS } from "../utils/tokens.js";
const router = Router();

router.post("/", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "email and password are required" });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }
  try {
    const usersCollection = getUsersCollection();
    const user = await usersCollection.findOne({
      email: email.trim().toLowerCase(),
    });
    if (
      !user ||
      !user.passwordHash ||
      !(await bcrypt.compare(password, user.passwordHash))
    ) {
      return res.status(401).json({ error: "Email or password is wrong." });
    } else {
      const { accessToken, refreshToken } = createTokens(user);
      await usersCollection.updateOne(
        { _id: user._id },
        { $set: { refreshTokenHash: hashToken(refreshToken) } },
      );
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: REFRESH_TOKEN_MS,
      });
      res.status(200).json({
        message: "login successfully",
        userId: user._id,
        accessToken,
      });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error logging in" });
  }
});

export default router;
