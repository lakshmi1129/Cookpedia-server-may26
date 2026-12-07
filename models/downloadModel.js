const mongoose = require('mongoose')

const downloadSchema = new mongoose.Schema({
    recipeId:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    cusine:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    count:{
        type:Number,
        required:true
    },
    usermail:{
        type:String,
        required:true
    }
})

const downloads = mongoose.model("downloads",downloadSchema)
module.exports = downloads