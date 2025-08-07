const express = require("express");
const {vips_ar} = require("../data/vipsjson");
const router = express.Router();
router.get("/",async(req,res) => {
    res.json(vips_ar)
})
router.get("/single/:index",async(req,res) => {
    const index = req.params.index
    res.json(vips_ar[index])
})
router.get("/search",async(req,res) => {
    const searchQ = req.query.s
    const filter_ar = vips_ar.filter((item) => item.name.includes(searchQ))
    res.json(filter_ar)
})
module.exports = router;