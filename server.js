const express = require("express");
const mongoose = require("mongoose")
const app = express()
const dotenv = require("dotenv");
const cors = require("cors")
const router = require("./controller/router.js");
const cookieParser = require("cookie-parser");
dotenv.config({
    path : ".env"
})

 mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("Mongodb connected successfully");   
}).catch((err) => [
    console.log(err)
])
const corsCookies = {
    origin: 'http://localhost:5173',
    credentials: true, 
}
app.use(cors(corsCookies))
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use(cookieParser())
app.use('/api/v1/user' , router)
app.get("/" , (req , res)=> {
    res.send(`<h1>Azam is here</h1>`)
})
app.listen(process.env.PORT , () => {
    console.log(`server is running in localhost://${process.env.PORT}`);
    
})