const saveRecipes = require('../models/saveRecipeModel')

// add to save recipe
exports.addRecipeToUserController  = async(req,res)=>{
    console.log("Inside addRecipeToUserController");
    const {id} = req.params
    const userMail = req.payload
    const {name,image} = req.body
    const existingRecipe = await saveRecipes.findOne({recipeId:id,userMail})
    if(existingRecipe){
        res.status(409).json("Recipe Already present in your collection...")
    }else{
        const newRecipe = await saveRecipes.create({recipeId:id,userMail,name,image})
        res.status(201).json(newRecipe)
    }
}

// get all user save recipe
exports.getuserCollectionController  = async(req,res)=>{
    console.log("Inside getuserCollectionController");
    const userMail = req.payload
    const userCollection = await saveRecipes.find({userMail})
    res.status(200).json(userCollection)
    
}

// delete user save recipe
exports.deleteuserCollectionController  = async(req,res)=>{
    console.log("Inside deleteuserCollectionController");
    const {id} = req.params
    const recipeDetails = await saveRecipes.findByIdAndDelete({_id:id})
    res.status(200).json(recipeDetails)
    
}