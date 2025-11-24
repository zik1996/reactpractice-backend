const connectDB = require("../config/db");

exports.addAdmin = async (req, res) => {
    try {
        const { UserId, UserName, Password, Email, Mobile } = req.body;

        const newUser = {
            UserId,
            UserName,
            Password,
        };

        const db = await connectDB();
        await db.collection("tbladmin").insertOne(newUser);

        res.send({ message: "User admin Added Successfully" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};