const express = require("./express");
const app = express();
const { router } = require("./router/route")
const PORT = 4000;
app.use('/api', router);
console.log(app.route)
app.get('/get', (req, res) => {
    res.status(200).send({ msg: "router is working" })
})


app.listen(PORT, () => {
    console.log("Server is started and listening at ",PORT);

})
