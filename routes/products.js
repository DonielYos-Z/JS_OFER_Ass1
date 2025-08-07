const express = require("express");
const axios = require("axios");
const router = express.Router();
router.get("/",async(req,res) => {
    const url = "http://fs1.co.il/bus/shop.php";
    axios.get(url)
    .then(resp => { 
        console.log(resp.data)
        res.json(resp.data)
    })
})

router.get("/axios",async(req,res) => {
    const url = "http://fs1.co.il/bus/shop.php";
    const resp = await axios.get(url)
    console.log(resp)
    res.json(resp.data);
})
module.exports = router;