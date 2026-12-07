const downloads = require("../models/downloadModel")

// add to download list
exports.downloadRecipe = async(req,res)=>{
    console.log("Inside downloadRecipe");
    const {id} = req.params
    const usermail = req.payload
    const {name,cusine,image} = req.body
    const existingRecipe = await downloads.findOne({recipeId:id})
    if(existingRecipe){
        existingRecipe.count += 1
        await existingRecipe.save()
        res.status(200).json(existingRecipe)
    }else{
        const newRecipe = await downloads.create({
            recipeId:id, name, cusine,image,count:1,usermail
        })
        res.status(201).json(newRecipe)
    }
    
}


// get all download list
exports.getAllDownloadRecipe = async(req,res)=>{
    console.log("Inside getAllDownloadRecipe");
    const usermail = req.payload
    const downloadList = await downloads.find({usermail})
    res.status(200).json(downloadList)  
}

// get all download List
exports.getDownloadList = async (req,res)=>{
    console.log("inside getDownloadList");
    const allDownloads= await downloads.find()
    res.status(200).json(allDownloads)
}
