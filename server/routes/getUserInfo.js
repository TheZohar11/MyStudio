import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  const user = req.user;
  if (!user) {
    return res.status(401).json({ error: "User not found" });
  } else {
    return res.status(200).json({
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
    });
  }
});

export default router;
