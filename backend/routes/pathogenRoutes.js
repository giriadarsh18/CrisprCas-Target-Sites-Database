import express from "express";
import Pathogen from "../models/Pathogen.js";

const router = express.Router();

// get all pathogens
router.get("/", async (req, res) => {
  const data = await Pathogen.find();
  res.json(data);
});

// search by pathogen name
router.get("/search", async (req, res) => {
  const { name } = req.query;
  const results = await Pathogen.find({ name: { $regex: name, $options: "i" } });
  res.json(results);
});

export default router;
