const connectDB = require("../config/db");

exports.getUsers = async (req, res) => {
    try {
        const db = await connectDB();
        const users = await db.collection("tblusers").find({}).toArray();
        res.send(users);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.addUser = async (req, res) => {
    try {
        const { UserId, UserName, Password, Email, Mobile } = req.body;

        const newUser = {
            UserId: Number(UserId),
            UserName,
            Password,
            Email,
            Mobile,
        };

        const db = await connectDB();
        await db.collection("tblusers").insertOne(newUser);

        res.send({ message: "User Added Successfully" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};
