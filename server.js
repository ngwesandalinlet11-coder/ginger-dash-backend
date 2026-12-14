const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Ginger Dash Backend is running!");
});

app.get("/status", (req, res) => {
  res.json({
    status: "online",
    game: "Ginger Dash 3D"
  });
});

// Exchange ကို အတည်ပြုစနစ် မချိတ်ရသေးသဖြင့် ပိတ်ထားသည်
app.post("/exchange", (req, res) => {
  res.status(503).json({
    success: false,
    message: "Exchange verification is not configured yet."
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Ginger Dash Backend started");
});
