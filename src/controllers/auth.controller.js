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

module.exports = {registerUser}