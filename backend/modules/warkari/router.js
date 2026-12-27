import express from "express"

const warkariRouter = express.Router();

warkariRouter.get("/warkari/toTemple/live-video-stream");
warkariRouter.get("/warkari/toTemple/schedule");
warkariRouter.get("/warkari/toTemple/argent-alert");
warkariRouter.get("/warkari/toTemple/darshan-booking");
warkariRouter.get("/warkari/toTemple/pooja-booking");
warkariRouter.get("/warkari/toTemple/donation");
warkariRouter.get("/warkari/toTemple/live-status");
warkariRouter.get("/warkari/toTemple/helpDesk");
