import { Router } from "express";
import { getUsersCollection } from "../config/db.js";
import { getAuthUser } from "../middleware/getAuthUser.js";
const router = Router();

router.post("/", async (req, res) => {
  const user = await getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: "Invalid token" });
  }
  try {
    await getUsersCollection().updateOne(
      { _id: user._id },
      { $unset: { refreshTokenHash: "" } },
    );
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Error logging out" });
  }

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.status(200).json({ message: "logged out" });
});

export default router;
