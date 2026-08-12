const mongoose = require("mongoose")

const netflix = mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
} , {timestamps: true})

const NetflixDB = mongoose.model("netflixDatabase" , netflix)

module.exports = NetflixDB