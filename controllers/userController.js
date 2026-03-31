const { hashPassword, comparePassword } = require("../helpers/authHelper")
const userModel = require("../models/userModel")
const JWT = require("jsonwebtoken")
var {expressjwt: jwt} = require("express-jwt")


const requireSignIn = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ["HS256"] 
})


const registerController = async (req, res) => {
    try{
        const {name, email, password} = req.body

        if(!name || !email || !password || password.length < 6){
            return res.status(400).send({
                success: false,
                message: "Please enter all fields and password must be at least 6 characters"
            })
        }

        //check existing user
        const existingUser = await userModel.findOne({email})

        if(existingUser){
            return res.status(500).send({
                success: false,
                message: "User already exists"
            })
        }

        //hashedpassword
        const hashedPassword = await hashPassword(password)

        //saveUser
        const user = await new userModel({name, email, password: hashedPassword}).save()


        return res.status(200).send({
            success: true,
            message: "User registered successfully"
        })
    }catch(error){
        console.log(`Error in registerController ${error.message}`)
        return res.status(500).send({
            success: false,
            message: "Error in registerController",
            error: error.message
        })
    }
}


const loginController = async(req, res) =>{
    try{
        const {email, password} = req.body

        if(!email || !password){
            return res.status(500).send({
                success: false,
                message: "Please enter all fields"
            })
        }

        const user = await userModel.findOne({
            email
        })
        
        if(!user){
            return res.status(500).send({
                success: false,
                message: "User not found"
            })
        }

        const match = await comparePassword(password, user.password)
        if(!match){
            return res.status(500).send({
                success: false,
                message: "Invalid username or password"
            })
        }

        //JWT Token
        const token = await JWT.sign({_id: user._id} , process.env.JWT_SECRET, {expiresIn: "7d"})


        user.password = undefined
        res.status(200).send({
            success: true,
            message: "Login Successfull",
            user: {
                token,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    }catch(error){
        console.log(error)
        return res.status(500).send({
            success: false,
            message:"Error in login api",
            error
        })
    }

}


const updateController = async(req, res) =>{
    try{
        const{name, email, password} = req.body

        const user = await userModel.findOne({email})

        if(password && password.length < 6){
            return res.status(500).send({
                success: false,
                message: "Password must be at least 6 characters"
            })
        }

        const hashedPassword = password ? await hashPassword(password) : undefined

        const updatedUser = await userModel.findOneAndUpdate({email}, {
            name: name || user.name,
            password: hashedPassword || user.password
        }, {new: true})

        updatedUser.password = undefined
        res.status(200).send({
            success: true,
            message: "User updated successfully",
            updatedUser
        })
        
    }catch(error){
        console.log(error)
        return res.status(500).send({
            success: false,
            message:"Error in user update API",
            error
        })
    }
}

module.exports = {requireSignIn, registerController, loginController,updateController}

