const queryService = require("../services/query.service");
const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
    console.log("body<<<<", req.body);
    queryService.createQuery(req.body)
        .then((response) => {
            res.status(200).send("Email send successfully");
        })
        .catch((err) => {
            console.log("Error creating query form", err)
            res.send(500, "Error creating query form", err)
        })
})
router.get("/", (req, res) => {
    queryService.getData().then((response) => {
        res.status(200).send(response);
    })
        .catch((err) => {
            res.status(500).send({ error: 'Something went wrong. Try again later!' })
        })
})
module.exports = router;