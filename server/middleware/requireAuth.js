import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { getUsersCollection } from "../config/db.js";

export async function requireAuth(req, res, next) {
  const token = getTokenFromHeader(req);

  if (!token) {
    return res.status(401).json({ error: "Authorization token required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.userId || !ObjectId.isValid(decoded.userId)) {
      return res.status(401).json({ error: "Invalid token" });
    }

    const user = await getUsersCollection().findOne({
      _id: new ObjectId(decoded.userId),
    });
    if (!user) {
      return res.status(401).json({ error: "Invalid token" });
    }

    req.user = user;
    next();
  } catch (e) {
    if (e.name === "JsonWebTokenError" || e.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Invalid token" });
    }
    console.error("Error verifying access token:", e);
    return res
      .status(500)
      .json({ error: "Server error during token verification" });
  }
}

export function getTokenFromHeader(req) {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  return null;
}
