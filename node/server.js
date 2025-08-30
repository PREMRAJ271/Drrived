const express = require('express'); 
const cors = require('cors');
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
require("dotenv").config()
const app = express();

app.use(cors());

app.use(express.json())
app.use(express.urlencoded({extended:true}))
mongoose.connect(process.env.MONGO_URI).then(resp => { 
    console.log("Database Connected!")
}).catch(error => console.log("Unable to connect to DB!"));
app.get("/", (req, res) => {
    res.send("Working!");
})
app.use("/api/contact", require("./controllers/contact.controller"));
app.use("/api/query", require("./controllers/query.controller"));
app.use("/api/auth", require("./controllers/auth.controller"));
app.use("/api", require("./controllers/user.controller"));
app.use("/api/otp", require("./controllers/otp.controller"));

app.all("*", function (req, res) {
    res.status(404).send("Drrived Backend Servers are Running");
});

app.listen(process.env.PORT, () => {
    console.log(`Server started at ${process.env.PORT}!`);  
})
