import jwt from "jsonwebtoken";
import crypto from "crypto";

export const REFRESH_TOKEN_MS = 30 * 24 * 60 * 60 * 1000;

export function createTokens(user) {
  const userId = user._id.toString();

  const accessToken = jwt.sign(
    { userId, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );

  const refreshToken = jwt.sign(
    { userId, jti: crypto.randomUUID() },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "30d" },
  );

  return { accessToken, refreshToken };
}

export function hashToken(token) {
  return crypto
    .createHmac("sha256", process.env.JWT_REFRESH_SECRET)
    .update(token)
    .digest("hex");
}
