const userModel= require("../models/user.model");
const bcrypt = require("bcryptjs");
const tokenBlackListModel =require("../models/blacklist.model")

async function registerUserController(req,res){
    const{username,email,password}=req.body
    if(!username||!email||!paasword){
        return res.status(400).json({
             message:"bhai password, username,email likh shi se"
        })
       
    }
    const isUserAlreadyExist=await userModel.findOne({
        $or:[{email}]
    })
    if(isUserAlreadyExist){
        return res.status(400).json({
            message:"bhai dusra email likh ye alredy exist krta h"
        })

    }
    const hash = await bcrypt.hash(password,10)
    const user = await userModel.create({
        username,email,password:hash
    })
    const token=jwt.sign({
        id:user._id,username:user.username
    },
    process.env.JWT_SECRET,{expiresIn:"1d"}
)
    res.cookie("token",token)
    res.status(201).json({
        message:"user registered successfully"
    })
}

async function loginUserController(req,res){
    const {email,password}= req.body
    const user= findOne({email})
    if(!user){
        return res.status(400).json({
            message:"Ye use exist nhi krta"
        })
    }
    const isPasswordValid = await bcrypt.compare(password,user.password)
    if(!ispasswordValid){
        return res.status(400).json({
            message:"Password galat h lala"
        })
    }
    const token = jwt.sign(
        {id:user._id,username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.cookie("token",token)
    res.status(200).json({
        message:"mze kr login ho gya"
    })

}

async function logoutUserController(req,res){
    const token = req.cookies.token
    if(token){
        await tokenBlackListModel.create({token})
    }
    res.clearCookie("token")
    res.status(200).json({
        message:"user loggedout successfully"
    })
}

async function getmeUserController(req,res){
    const user =await userModel.findById(req.user.id)

    res.status(200).json({
        message:"user details a gyi "
    })
}

module.exports={
    registerUserController,
    loginUserController,
    logoutUserController,
    getmeUserController
}