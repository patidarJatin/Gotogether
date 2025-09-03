const validator = require('validator')

const captainValidate=(req)=>{
    const{username,email,password} = req.body;
    if(!username || !email|| !password){
        throw new Error ("All fields are required")
    }
    if(password.length<8 && !validator.isStrongPassword(password)){
        throw new Error ("Password must be at least 8 characters long")
    }
    if(!validator.isEmail(email)){
        throw new Error ("Please provide a valid email")
    }
}

module.exports = captainValidate