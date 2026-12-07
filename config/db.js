const mongoose = require('mongoose')

const connectionString = process.env.DB_CONNECTION_URL

mongoose.connect(connectionString).then(res=>{
    console.log("Database Connection Successfull!!!");
}).catch(err=>{
    console.log("Database connection Failed!!!");
    console.log(err);  
})