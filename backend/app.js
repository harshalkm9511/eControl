const express = require("express");
const cors = require("cors");
const app = require("./server");
const cookieParser = require("cookie-parser");

const authRouter = require("./modules/auth/user.router.js");
const warkariRouter = require("./modules/warkari/router.js");

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/warkari", warkariRouter);

app.get("/", (req, res) => {
    res.send("server is running on port 3000");
});