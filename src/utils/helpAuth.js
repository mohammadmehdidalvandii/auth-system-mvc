const {sign ,verify} = require('jsonwebtoken');
const {hash , compare} =  require('bcryptjs');
// the better .env
const jwt_sc = "sjndkjasjkdnjksandjsandjsajndknsajdnjkas"

// generate token
 const generateToken = (data)=>{
    try{
        const token = sign(data , jwt_sc ,{expiresIn: '1h'})
        return token
    } catch(error){
        throw new Error(` invalid token => ${error}`)
    }
};

// verify token 
const verifyToken = (token)=>{
    try{
        const payload = verify(token ,jwt_sc);
        return payload
    } catch(error){
        throw new Error(`Invalid verify token => ${error}`);
    }
};
// hash password
const hashedPassword = async (password)=>{
    const hashPassword = await hash(password,10);
    return hashPassword
};

// compare password
const verifyPassword = async (password , hashedPassword)=>{
    const isValid = await compare(password , hashedPassword)
    return isValid
}


module.exports = {
    generateToken,
    verifyToken,
    hashedPassword,
    verifyPassword
}