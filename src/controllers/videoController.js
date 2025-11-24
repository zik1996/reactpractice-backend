const connectDB = require("../config/db");

exports.getVideos = async (req, res) => {
    try {
        const db = await connectDB();
        const videos = await db.collection("tblvideos").find({}).toArray();
        res.send(videos);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.getVideo = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const db = await connectDB();
        const video = await db.collection("tblvideos").find({ VideoId: id }).toArray();
        res.send(video);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.addVideo = async (req, res) => {
    try {
        const { VideoId, Title, Url, Comment, Likes, Category_Id } = req.body;

        const newVideo = {
            VideoId: Number(VideoId),
            Title,
            Url,
            Comment,
            Likes: Number(Likes),
            Category_Id: Number(Category_Id),
        };

        const db = await connectDB();
        await db.collection("tblvideos").insertOne(newVideo);

        res.send({ message: "Video Added Successfully" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.updateVideo = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { VideoId, Title, Url, Comment, Likes, Category_Id } = req.body;

        const updatedVideo = {
            VideoId: Number(VideoId),
            Title,
            Url,
            Comment,
            Likes: Number(Likes),
            Category_Id: Number(Category_Id),
        };

        const db = await connectDB();
        await db.collection("tblvideos").updateOne({ VideoId: id }, { $set: updatedVideo });

        res.send({ message: "Video Updated Successfully" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.deleteVideo = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const db = await connectDB();
        await db.collection("tblvideos").deleteOne({ VideoId: id });

        res.send({ message: "Video Deleted Successfully" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};
