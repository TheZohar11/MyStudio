import { Router } from "express";
import { getClassesCollection } from "../config/db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  let classesCollection = getClassesCollection();
  try {
    const classes = await classesCollection
      .find({
        active: true,
        endsAt: { $gt: new Date() },
      })
      .sort({ startsAt: 1 })
      .toArray();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ Error: error });
  }
});

export default router;
