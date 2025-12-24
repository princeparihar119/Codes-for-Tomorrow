require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth")

const app = express();
PORT = 5000;

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("DB is Connected"))
.catch(err => console.log(err));

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
   console.log(`Server running port ${process.env,PORT}`);
});
