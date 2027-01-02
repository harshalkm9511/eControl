const express = require("express");
const warkariRouter = express.Router();

const getHomeData = require("./controller.js");
const validateHome = require("./validator.js");
const validationResult = require("../../middleware/validateRequest.js");

warkariRouter.get("/toTemple/home/:tempId", validateHome, validationResult, getHomeData);

// warkariRouter.get("/toTemple/live-video-stream");
// warkariRouter.get("/toTemple/darshan-booking");
// warkariRouter.get("/toTemple/pooja-booking");
// warkariRouter.get("/toTemple/donation");

module.exports = warkariRouter;