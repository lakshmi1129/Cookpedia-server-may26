const express = require("express")
const recipeController = require("../controllers/recipeController")
const feedbackController = require("../controllers/feedbackController")
const saveRecipeController = require("../controllers/saveRecipeController")
const downloadController = require("../controllers/downloadController")


const userController = require('../controllers/userController')
const jwtMiddleware = require('../middlewares/jwtMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')
const adminMiddleware = require('../middlewares/adminMiddleware')



const router = new express.Router()

// unauthorized Routes

// Get all recipes
router.get('/recipes',recipeController.getAllRecipeController)

// add feedback
router.post('/feedbacks',feedbackController.addFeedbackController)

// Register
router.post('/register',userController.register)

// login
router.post('/login',userController.loginController)

// get approved feedback
router.get('/approve-feedbacks',feedbackController.getAllPositiveFeedbackList)


// authorized routes

// USER
// view recipe
router.get('/recipe/:id',jwtMiddleware,recipeController.viewRecipeController)

// get related recipe
router.get('/related-recipe/:id',jwtMiddleware,recipeController.relatedRecipeController)

// save recipe
router.post('/user-collection/:id',jwtMiddleware,saveRecipeController.addRecipeToUserController)

// get user recipe/ collection
router.get('/user-collection',jwtMiddleware,saveRecipeController.getuserCollectionController)


// delete user recipe/ collection
router.delete('/user-collection/:id',jwtMiddleware,saveRecipeController.deleteuserCollectionController)

// Download recipe
router.post('/download/:id',jwtMiddleware,downloadController.downloadRecipe)

// Get all Download recipe
router.get('/downloads',jwtMiddleware,downloadController.getAllDownloadRecipe)

// edit user profile
router.put('/users/:id',jwtMiddleware,multerMiddleware.single('picture'),userController.editUserProfile)


// ADMIN

// Get all Users
router.get('/users',adminMiddleware,userController.getUserList)
// Get all downloads
router.get('/downloadList',adminMiddleware,downloadController.getDownloadList)
// Get all feedbacks
router.get('/feedbacks',adminMiddleware,feedbackController.getAllFeedbackList)

// update feedbacks
router.put('/feedbacks/:id',adminMiddleware,feedbackController.updateFeedbackStatus)


// Add recipe
router.post('/recipes',adminMiddleware,recipeController.addRecipeController)

// Edit recipe
router.put('/recipes/:id',adminMiddleware,recipeController.editRecipeController)


// delete recipe
router.delete('/recipes/:id',adminMiddleware,recipeController.deleteRecipeController)





module.exports = router