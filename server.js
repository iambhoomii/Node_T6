require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const auth = require("./middleware/auth");
const role = require("./middleware/role");

const app = express();

app.use(express.json());

app.use(helmet());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100
    })
);

mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("MongoDB Connected");

})
.catch((err) => {

    console.log("MongoDB Connection Error:");
    console.log(err);

});

app.get("/", (req, res) => {
    res.send("Authentication API Running");
});

app.use("/auth", authRoutes);

app.get("/profile", auth, (req, res) => {

    res.status(200).json({

        message: "Welcome to your profile!",

        user: req.user

    });

});

app.get("/admin", auth, role("admin"), (req, res) => {

    res.status(200).json({

        message: "Welcome Admin!"

    });

});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});