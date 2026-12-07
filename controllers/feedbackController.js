const feedbacks = require("../models/feedbackModel")

// add feedbacks
exports.addFeedbackController = async (req,res)=>{
    console.log("Inside addFeedbackController");
    const {name,email,message} = req.body
    const newFeedback = await feedbacks.create({name,email,message})
    res.status(201).json(newFeedback)
}

// get all feedback List
exports.getAllFeedbackList = async (req,res)=>{
    console.log("inside getALlFeedbackList");
    const allFeedbacks= await feedbacks.find()
    res.status(200).json(allFeedbacks)
}


// update feedback status
exports.updateFeedbackStatus = async (req,res)=>{
    console.log("inside updateFeedbackStatus");
    const {id} = req.params
    const {status} = req.body
    const updateFeedback= await feedbacks.findById({_id:id})
    updateFeedback.status = status
    await updateFeedback.save()
    res.status(200).json(updateFeedback)
}

// get all positive feedback List
exports.getAllPositiveFeedbackList = async (req,res)=>{
    console.log("inside getAllPositiveFeedbackList");
    const allFeedbacks= await feedbacks.find({status:{$eq:'approved'}})
    res.status(200).json(allFeedbacks)
}
