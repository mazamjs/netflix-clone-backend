const express = require("express");
const {register , signIn, logout} = require("./controller.js");
const router = express.Router()

router.post("/register" ,register)
router.post('/signin' , signIn)
router.get("/logout" , logout)
module.exports = router