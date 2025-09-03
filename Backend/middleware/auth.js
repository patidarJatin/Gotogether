const jwt = require('jsonwebtoken')
const userModel = require('../models/user.model')
const BlackListTokenModel = require('../models/BlackListToken.model')
const captainModel = require('../models/captain.model')

const userAuth = async(req,res,next)=>{
try {
    //read the token from cookies
const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
//validate the token
if(!token){
    throw new Error("Token not found")
}

const isBlacklist = await BlackListTokenModel.findOne({token : token})
if(isBlacklist){
    res.status(401).json({message:"Unauthorized",success:false})
}
//decode the token
const DecodeData = jwt.verify(token,process.env.JWT_SECRET)
//find the user
const user = await userModel.findById(DecodeData.id)
if(!user){
    throw new Error("User not found")
}
req.user = user
//attach the user to req.user
 return next()
} catch (error) {
    res.status(400).json({message:"bad error",success:false,error:error.message})
}
}


const captainAuth = async(req,res,next)=>{
    try {
        //read the token from cookies
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
    //validate the token
    if(!token){
        throw new Error("Token not found")
    }
    
    const isBlacklist = await BlackListTokenModel.findOne({token : token})
    if(isBlacklist){
        res.status(401).json({message:"Unauthorized",success:false})
    }
    //decode the token
    const DecodeData = jwt.verify(token,process.env.JWT_SECRET)
    //find the user
    const user = await captainModel.findById(DecodeData.id)
    if(!user){
        throw new Error("User not found")
    }
    req.user = user
    //attach the user to req.user
     return next()
    } catch (error) {
        res.status(400).json({message:"bad error",success:false,error:error.message})
    }
    }

module.exports = {userAuth,captainAuth}