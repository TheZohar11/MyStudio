import jwt from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { getUsersCollection } from "../config/db.js";
import { getTokenFromHeader } from "./requireAuth.js";

export async function getAuthUser(req) {
  const token = getTokenFromHeader(req);
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return await getUsersCollection().findOne({
      _id: new ObjectId(decoded.userId),
    });
  } catch (e) {
    return null;
  }
}
