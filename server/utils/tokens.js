import jwt from "jsonwebtoken";
import crypto from "crypto";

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
    { expiresIn: "7d" },
  );

  return { accessToken, refreshToken };
}

export function hashToken(token) {
  return crypto
    .createHmac("sha256", process.env.JWT_REFRESH_SECRET)
    .update(token)
    .digest("hex");
}
