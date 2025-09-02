const { error } = require("console");
const mongoose = require("mongoose");

const db_Url = "mongodb://localhost:27017/UsersDb";

mongoose.connect(db_Url)
.then(()=>{
    console.log("MongoDb Connected");
}).catch((error)=>{
    console.log(error.message);
    process.exit(1);
});