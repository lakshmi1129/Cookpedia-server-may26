const users = require("../models/userModel")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// register
exports.register = async (req,res)=>{
    console.log("inside RegisterController");
    const {username,email,password} = req.body
    const existingUser = await users.findOne({email})
    if(existingUser){
        res.status(409).json("Account Already Exist.. Please login with your Credentials!!!")
    }else{
        const encryptedPassword = await bcrypt.hash(password,10)
        const newUser = await users.create({
            username,email,password:encryptedPassword
        })
        res.status(201).json(newUser)
    }
}


// login
exports.loginController = async (req,res)=>{
    console.log("inside LoginController");
    const {email,password} = req.body
    const existingUser = await users.findOne({email})
    if(existingUser){
        const isPasswordmatch = await bcrypt.compare(password,existingUser.password)
        if(isPasswordmatch){
            const token = jwt.sign({userMail:email,role:existingUser.role},process.env.JWT_SECRET)
            res.status(200).json({user:existingUser,token})
        }else{
              res.status(409).json("Authentication failed..Incorrect Password!!!")
        }
       
    }else{
        res.status(409).json("Account DoesNot Exist.. Please Register with US!!!")
    }
}

// user profile update
exports.editUserProfile = async (req,res)=>{
    console.log("inside editUserProfile");
    const uploadPicture = req.file
    const {id} = req.params
    const existingUser = await users.findById({_id:id})
    existingUser.picture = uploadPicture.filename
    await existingUser.save()
    res.status(200).json(existingUser)
}


// get all user List
exports.getUserList = async (req,res)=>{
    console.log("inside getUserList");
    const allUsers = await users.find({role:{$eq:"user"}})
    res.status(200).json(allUsers)
}

