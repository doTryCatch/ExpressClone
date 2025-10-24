const express = require('express');
const UserRoute = express.Router();

UserRoute.get('/getUser', (req, res) => {
    console.log(req.method)

})
UserRoute.get('/getUserData', (req, res) => {
    console.log(req.method)

})
module.exports = { UserRoute };