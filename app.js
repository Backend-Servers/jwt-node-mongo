const express = require("express");
const router = require("./routes/users.route");
const app = express();
require("./config/db");
app.use(require("body-parser").urlencoded({extended:true}));
app.use(require("body-parser").json());

//HANDLE USERS ROUTE
app.use( router );

//ROUTE NOT FOUND
app.use((req,res)=>{
    res.send("404 error! Route not found");
});
//SERVER ERROR
app.use((req,res)=>{
    res.send("500 error. Something broke");
});



module.exports = app;