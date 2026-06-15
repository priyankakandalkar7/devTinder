const express = require("express");//referencing express from node modules
const app = express(); //instance of express app

//request handler
app.use("/user",(req,res) => {
    // res.send("router handler 1");
});

//listen on some port so anybody csn connect
app.listen(3000, () => {
    console.log('server is listening successfully');

});