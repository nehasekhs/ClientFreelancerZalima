const express = require("express");
const router = express.Router();

// Temporary dummy freelancers (replace with MongoDB later)
const freelancers = [
  {
    id: 1,
    name: "Rahul Dev",
    title: "Full Stack Developer",
    hourlyRate: 500,
    photo: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    name: "Priya Sharma",
    title: "UI/UX Designer",
    hourlyRate: 400,
    photo: "https://i.pravatar.cc/150?img=2"
  }
];

// GET /api/freelancers
router.get("/", (req, res) => {
  res.json({ freelancers });
});

module.exports = router;
