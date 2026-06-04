import express from "express";
import axios from "axios";

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const result = await axios.get("https://secrets-api.appbrewery.com/random");
    res.render("index", {
      secret: result.data.secret,
      user: result.data.username,
    });
  } catch (error) {
    console.error(error.response?.data ?? error.message);
    res.status(500).send("Error fetching secret. Please try again.");
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
