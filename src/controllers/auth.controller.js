const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const bcrypt = require('bcryptjs')

async function registerUser(req,res){
    const {username , email, password} = req.body

    const isUserAlreadyExists = await userModel.findOne({
        $or:[
            email,
            username
        ]
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message : "User Already Exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign({
        id: user._id
    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User Registered Successfully"
    })
}

async function loginUser(req,res){
    const {username, email, password } = req.body

    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    
    if(!user){
        return res.status(401).json({
            message: "Invalid Credentials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message: "Invalid Credential"
        })
    }
    
    const token = jwt.sign({
        id : user._id
    }, process.env.JWT_SECRET)

    res.cookie('token', token)

    res.status(200).json({
        message : "User logged in Successfully"
    })
}

module.exports = {registerUser, loginUser}