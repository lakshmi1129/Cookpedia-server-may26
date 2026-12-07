const recipes = require("../models/recipeModel")

// get recipes
exports.getAllRecipeController = async(req,res)=>{
    console.log("Inside GetAllRecipes controller");
    const allRecipes = await recipes.find()
    res.status(200).json(allRecipes)
}

// view  recipe
exports.viewRecipeController = async(req,res)=>{
    console.log("Inside viewRecipeController");
    const {id} = req.params
    const recipeDetails = await recipes.findById({_id:id})
    res.status(200).json(recipeDetails)
}

// get related  recipe
exports.relatedRecipeController = async(req,res)=>{
    console.log("Inside relatedRecipeController");
    const {cuisine} = req.query
    const {id} = req.params
    const relatedRecipes = await recipes.find({cuisine,_id:{$ne:id}})
    res.status(200).json(relatedRecipes)
}

// Add   recipe controller
exports.addRecipeController = async(req,res)=>{
    console.log("Inside addRecipeController");
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body
    const existingRecipe = await recipes.findOne({name})
    if(existingRecipe){
        res.status(409).json("Recipe Already In the List..Sorry.. Add Another one!!!")
    }else{
        const newRecipe = await recipes.create({
            name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType
        })
         res.status(201).json(newRecipe)
    }
   
}

// Edit recipe controller
exports.editRecipeController = async(req,res)=>{
    console.log("Inside editRecipeController");
    const {id} = req.params
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = req.body
    const updateRecipe = await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
    res.status(200).json(updateRecipe)  
}

// Delete recipe controller
exports.deleteRecipeController = async(req,res)=>{
    console.log("Inside deleteRecipeController");
    const {id} = req.params
    const recipeDetails = await recipes.findByIdAndDelete({_id:id})
    res.status(200).json(recipeDetails)  
}