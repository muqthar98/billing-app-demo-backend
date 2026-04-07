const express = require("express");
const cors = require("cors")
const app = express();

app.use(cors({origin:"https://stupendous-lolly-095e51.netlify.app/"}))
app.use(express.json());

const collectionRoutes = require("./routes/collectionRoutes");

app.use("/api/:collection", collectionRoutes);

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});