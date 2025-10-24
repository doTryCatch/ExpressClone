const express = require('express');
const router = express.Router();

const { UserRoute } = require("./userRoute");
const { BlogRoute } = require("./blogRoute")
// console.log(BlogRoute.route)
router.use('/blog', BlogRoute);
router.use('/user', UserRoute)



module.exports = { router };
