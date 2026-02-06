
import express from "express";
import Provider from "../models/provider.js";

const router = express.Router();

// Search providers by location
router.get("/search", async (req, res) => {
  const { location } = req.query;

  try {
    const providers = await Provider.find(
      location ? { location } : {}
    ).populate("skill");

    res.json(providers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new provider
router.post("/", async (req, res) => {
  try {
    const provider = new Provider(req.body);
    const savedProvider = await provider.save();
    res.status(201).json(savedProvider);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET providers by skill + location
router.get("/filter", async (req, res) => {
  try {
    const { skill, location } = req.query;

    const query = {};
    if (skill) query.skill = skill;
    if (location) query.location = location;

    const providers = await Provider.find(query).populate("skill");
    res.json(providers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.patch("/:id/rating", async (req, res) => {
  try {
    const { rating } = req.body;

    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { rating },
      { new: true }
    );

    res.json(provider);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


export default router;
