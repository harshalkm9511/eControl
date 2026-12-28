const express = require("express");

const getHomeData = require("./controller.js");

const warkariRouter = express.Router();

warkariRouter.get("/toTemple/home/:tempId", getHomeData);

// warkariRouter.get("/toTemple/live-video-stream");
// warkariRouter.get("/toTemple/darshan-booking");
// warkariRouter.get("/toTemple/pooja-booking");
// warkariRouter.get("/toTemple/donation");

module.exports = warkariRouter;