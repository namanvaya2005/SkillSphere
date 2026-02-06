import express from "express";
import Skill from "../models/skill.js";

const router = express.Router();

// POST → Create a skill
router.post("/", async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const savedSkill = await skill.save();
    res.status(201).json(savedSkill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET → Get all skills
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;   // ← THIS LINE IS REQUIRED
