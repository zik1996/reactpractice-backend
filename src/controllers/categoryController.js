const connectDB = require("../config/db");

exports.getCategories = async (req, res) => {
    try {
        const db = await connectDB();
        const categories = await db.collection("tblcategories").find({}).toArray();
        res.send(categories);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.getCategory = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const db = await connectDB();
        const category = await db.collection("tblcategories").find({ Category_Id: id }).toArray();
        res.send(category);
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};

exports.addCategory = async (req, res) => {
    try {
        const { Category_Id, CategoryName } = req.body;

        const newCategory = {
            Category_Id: Number(Category_Id),
            CategoryName,
        };

        const db = await connectDB();
        await db.collection("tblcategories").insertOne(newCategory);

        res.send({ message: "Category Added Successfully" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
};
