const NetflixDB = require("../models/netflixmodel.js");
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')
async function register(req , res) {
    try {
        const {name , email , password} = req.body
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;
        const passwordRegex = /^.{6,}$/;
        if (!name || !email || !password) {
            return res.status(400).json({
                message : "invalid data",
                success : false
            })
        }
        if (!emailRegex.test(email)) {
           return res.status(409).json({
                message : "invalid email",
                success : false
            })
        }
        if (!passwordRegex.test(password)) {
            return res.status(405).json({
                message : "password length must be greater than and equal to 6",
                success : false
            })
        }
        const user = await NetflixDB.findOne({email})
        if (user) {
            return res.status(405).json({
                message : "email already existed",
                success : false
            })
        }
        const hashPassword = await bcrypt.hash(password , 12)
        await NetflixDB.create({
            name,
            email,
            password : hashPassword
        })
        res.status(200).json({
            message : "user added successfully",
            success : true
        })
    } catch (error) {
        res.status(400).json({
            message : error,
            success : false
        })
    }
}
async function signIn(req , res) {
    try {
    const {email , password} = req.body
    const user = await NetflixDB.findOne({email})
    if (!user) {
        res.status(400).json({
            message : "invalid email or password",
            success : false
        })
    }
    const Ispassword = await bcrypt.compare(password , user.password)
    if (!Ispassword) {
        res.status(400).json({
            message : "invalid email or passowrd",
            success : false
        })
    }
    const token = await jwt.sign({ email: user.email , password : user.password , id : user._id }, process.env.SCRET_KEY);
   return res.status(200).cookie("token" , token).json({
    message : `Hey "${user.name}" welcome in the netflix `,
    success : true,
    user
   })
    } catch (error) {
        res.status(409).json({
            message : error,
            success : false
        })
    }
}
async function logout(req ,res) {
    res.status(200).cookie("token" , "").json({
        message : "user logout successfully",
        success : true
    })
}
module.exports = {register , signIn , logout}