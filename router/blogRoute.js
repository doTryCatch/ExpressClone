const express = require('express');

const BlogRoute = express.Router();
BlogRoute.get('/getBlog', (req, res) => {
    console.log(req.method)
    res.send({ mas: "blog data is fetched!!" })

})
BlogRoute.get('/getData', (req, res) => {
    console.log(req.method)

})
module.exports = { BlogRoute };
