import { Router } from "express";
import { ObjectId } from "mongodb";
import validator from "validator";
import bcrypt from "bcryptjs";
import { getUsersCollection } from "../config/db.js";
import { createTokens, hashToken, REFRESH_TOKEN_MS } from "../utils/tokens.js";

const router = Router();

router.post("/", async (req, res) => {
  const { firstName, lastName, email, phone = "", password } = req.body ?? {};

  if (!firstName?.trim() || !lastName?.trim() || !email || !password) {
    return res.status(400).json({
      error: "First name, last name, email, and password are required",
    });
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (!validator.isEmail(normalizedEmail)) {
    return res.status(400).json({ error: "Invalid email format" });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ error: "Password must be at least 6 characters" });
  }

  try {
    const usersCollection = getUsersCollection();

    const existingUser = await usersCollection.findOne({
      email: normalizedEmail,
    });
    if (existingUser) {
      return res.status(409).json({ error: "Email is already registered" });
    }

    const userId = new ObjectId();
    const passwordHash = await bcrypt.hash(password, 12);
    const now = new Date();

    const { accessToken, refreshToken } = createTokens({
      _id: userId,
      email: normalizedEmail,
    });

    const newUser = {
      _id: userId,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      passwordHash,
      authProvider: "LOCAL",
      googleId: null,
      refreshTokenHash: hashToken(refreshToken),
      createdAt: now,
      updatedAt: now,
    };

    await usersCollection.insertOne(newUser);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: REFRESH_TOKEN_MS,
    });

    return res.status(201).json({
      message: "User created successfully",
      accessToken,
      user: {
        id: userId.toString(),
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        phone: newUser.phone,
      },
    });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(409).json({ error: "Email is already registered" });
    }
    console.error("Error creating user:", e);
    return res.status(500).json({ error: "Error creating the user" });
  }
});

export default router;
