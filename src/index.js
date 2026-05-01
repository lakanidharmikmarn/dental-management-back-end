// console.log("Hello Node");
require('dotenv').config();
const express = require("express");
const cookieParser = require('cookie-parser')
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser())


// api
const apiRoutes = require("./routes/api/v1");
const connectMangoDB = require('./db/mangoDB');
const googleProvider = require('./service/passport');

// connect to MongoDB
connectMangoDB();
googleProvider();

app.use("/api/v1", apiRoutes);
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});