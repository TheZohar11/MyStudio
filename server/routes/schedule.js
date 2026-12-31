import { Router } from "express";
import { getClassesCollection } from "../config/db.js";

const router = Router();

router.get("/", async (req, res) => {
  let classesCollection = getClassesCollection();
  try {
    const classes = await classesCollection
      .find({})
      .sort({ startsAt: 1 })
      .toArray();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ Error: error });
  }
});

export default router;
