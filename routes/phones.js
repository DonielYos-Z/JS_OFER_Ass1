const express = require("express");
const axios = require("axios");
const router = express.Router();

const PHONES_URL = "http://fs1.co.il/bus/phones/list.php";

router.get("/", async (req, res) => {
    const resp = await axios.get(PHONES_URL);
    res.json(resp.data);
});

router.get("/single/:id", async (req, res) => {
    const { id } = req.params;
    const resp = await axios.get(PHONES_URL);
    const phone = resp.data.find(item => item.id == id);
    res.json(phone || {});
});

router.get("/search", async (req, res) => {
    const query = req.query.s?.toLowerCase();
    const resp = await axios.get(PHONES_URL);
    const results = resp.data.filter(item =>
        item.cpu?.toLowerCase().includes(query) ||
        item.gpu?.toLowerCase().includes(query)
    );
    res.json(results);
});

module.exports = router;

