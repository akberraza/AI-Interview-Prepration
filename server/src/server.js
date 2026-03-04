const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db.js");
const authRouter = require("./routers/authRoutes.js");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, console.log(`Server running on PORT ${PORT}`));
}).catch(err => console.log(err.message));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use("/api/interview", require("./routers/interviewRoutes.js"));