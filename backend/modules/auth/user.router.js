const express = require("express");
const authRouter = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("./user.model");
const { validateSignup, validateSignin } = require("./user.validate");
const validateRequest = require("../../middleware/validateRequest");


authRouter.post("/signup", validateSignup, validateRequest, async (req, res) => {
    const { email, phone, name, password, service_role } = req.body;

    const hash = await bcrypt.hash(password, 8);

    const user = await User.create({
        email,
        phone,
        name,
        password: hash,
        service_role: service_role
    });

    const token = jwt.sign(
        { email: user.email, role: user.service_role, id: user.id, tempId: user.tempId },
        process.env.SECRET_KEY,
        { expiresIn: "7d" }
    );

    res.cookie("token", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false
    });

    res.status(200).json({
        message: "signup success",
        name: user.name,
        role: user.service_role[0]
    });
});

authRouter.post("/signin", validateSignin, validateRequest, async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    const isAuthenticated = await bcrypt.compare(password, user.password);

    if (!isAuthenticated) {
        // throw error
    }

    const token = jwt.sign(
        { email: user.email, role: user.service_role, id: user.id, tempId: user.tempId },
        process.env.SECRET_KEY,
        { expiresIn: "7d" }
    );

    res.cookie("token", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: false
    });

    res.status(200).json({
        message: "login success",
        name: user.name,
        tempId: user.tempId,
        role: user.service_role[0]
    });
});

authRouter.get("/authMe", async (req, res) => {
    const token = req.cookies.token;
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const userId = decoded.id;

    const user = await User.findById(userId);

    if (!user) {
        // throw an error
    }

    res.status(200).json({
        message: "Authentication success",
        name: user.name,
        tempId: user.tempId,
        role: user.service_role[0]
    });
})

module.exports = authRouter;