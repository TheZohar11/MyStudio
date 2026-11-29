import { Router } from "express";
import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { getUsersCollection } from "../config/db.js";
import { createTokens, hashToken } from "../utils/tokens.js";

const router = Router();

router.post("/", async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ error: "Refresh token required" });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    if (!decoded.userId || !ObjectId.isValid(decoded.userId)) {
      return res.status(401).json({ error: "Invalid refresh token" });
    }

    const user = await getUsersCollection().findOne({
      _id: new ObjectId(decoded.userId),
    });
    if (!user || hashToken(refreshToken) !== user.refreshTokenHash) {
      return res.status(401).json({ error: "Invalid refresh token" });
    }

    const { accessToken } = createTokens(user);
    return res.status(200).json({ accessToken });
  } catch (e) {
    if (e.name === "JsonWebTokenError" || e.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Invalid refresh token" });
    }
    console.error("Error refreshing access token:", e);
    return res.status(500).json({ error: "Server error during token refresh" });
  }
});

export default router;
