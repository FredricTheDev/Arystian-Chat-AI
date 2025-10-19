import express from "express";
import fetch from "node-fetch";
import cors from "cors";
 
const app = express();
app.use(cors());
app.use(express.json());

app.post("/moderate", async (req, res) => {
  const { message } = req.body;

  const response = await fetch("https://api.openai.com/v1/moderations", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "omni-moderation-latest",
      input: message,
    }),
  });

  const data = await response.json();
  res.json(data);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Moderation API listening on port ${PORT}`));