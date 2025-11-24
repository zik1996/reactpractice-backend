const express = require("express");
const router = express.Router();
const {
    getVideos,
    getVideo,
    addVideo,
    updateVideo,
    deleteVideo
} = require("../controllers/videoController");

// This is all Videos routes
router.get("/", getVideos);
router.get("/:id", getVideo);
router.post("/", addVideo);
router.put("/:id", updateVideo);
router.delete("/:id", deleteVideo);

module.exports = router;
