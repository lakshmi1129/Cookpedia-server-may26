const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    picture:{
        type:String,
        default:"https://static.vecteezy.com/system/resources/thumbnails/057/863/522/small/stunning-traditional-user-avatar-transparent-background-with-green-checkmark-premium-free-png.png"
    },
    role:{
         type:String,
         default:"user"
    }
})

const users = mongoose.model("users",userSchema)
module.exports = users