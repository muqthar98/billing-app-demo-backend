const express = require("express");
const cors = require("cors")
const app = express();

app.use(cors({origin:"http://localhost:3000"}))
app.use(express.json());

const collectionRoutes = require("./routes/collectionRoutes");

app.use("/api/:collection", collectionRoutes);

app.listen(3001, () => {
  console.log("Server running on http://localhost:3000");
});