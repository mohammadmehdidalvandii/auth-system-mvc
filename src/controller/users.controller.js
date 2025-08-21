const UserModel = require('../models/users.model');
const {generateToken , verifyToken , hashedPassword , verifyPassword} = require('../utils/helpAuth');

exports.register = async (req , res)=>{
    const {username , email , password} = req.body;
    console.log("register" , username ,email , password)
    try{
        // validation
        const existUser = await UserModel.findOne({email});
        if(existUser) return res.status(400).json({message:"User already ❌"})
        const hashPassword  = await hashedPassword(password)

        const user = await UserModel.create({username , email , password:hashPassword});
        console.log("user ->" , user)
        if(user){
            return  res.status(201).json({
                message:"User registered successfully ✅",
                data:user
            })
        }

    } catch(error){
        res.status(400).json({
            message:"Error register",
            error:error.message,
        })
    }
};

exports.login = async (req , res)=>{
    const {email , password} = req.body
    try{
        const existUser = await UserModel.findOne({email});
        if(!existUser) return res.status(400).json({message:"User not found ❌"})
            console.log("ex" , existUser.password)
        const isMatch = await verifyPassword(password , existUser.password);
        console.log(isMatch)
        if(!isMatch) return res.status(400).json({message:"Invalid password"});
        
        const token = generateToken({
            id:existUser._id,
            username:existUser.username,
            email:existUser.email
        })
        res.status(200).header('Authorization',  `Bearer ${token}`).json({
            statusCode:200,
            message:"Login user successfully ✅",
            data:{token}
        })

    } catch(error){
        res.status(400).json({ error: err.message });
    }
};


exports.getAllUser = async (req,res)=>{
    const users = await UserModel.find({});
    return res.status(200).json({
        message:"get all users ",
        data:users
    })
}