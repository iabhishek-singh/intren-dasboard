// backend/server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());

app.get("/user", (req, res) => {
  res.json({
    name: "Abhishek Singh",
    referralCode: "abhishek2025",
    totalDonations: 5000
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
