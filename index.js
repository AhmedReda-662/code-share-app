const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const codeRoute = require("./api/codeRoute");
const morgan = require("morgan");
const cors = require("cors");
const serverless = require("serverless-http");
dotenv.config({ path: "./config.env" });

connectDB();
const app = express();
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

// Route
app.use("/api/v1/codes", codeRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${process.env.PORT}`);
});
