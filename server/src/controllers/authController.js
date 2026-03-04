const User = require("../models/User.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Validator = require("validator");

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET,{
        expiresIn: "7d"
    });
}

exports.registerUser = async(req, res) => {
    try {
        
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        if(!Validator.isEmail(email)){
            return res.status(400).json({
                message: "Invalid email format"
            })
        };

        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({
                message: "user already exists"
            })
        }

        if(!Validator.isStrongPassword(password)){
            return res.status(400).json({
                message: "password must be strong"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashPassword
        });

        res.status(201).json({
            message: "User registered Successfully!"
        })

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

exports.loginUser = async(req, res) => {
    try {
        
        const { email, password} = req.body;

        if( !email || !password){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message: 'Invalid credentials'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const token = generateToken(user._id);
        
        res.cookie("token",token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.json({
            message: "Login Successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
}

exports.logoutUser = async(req, res) => {
    try {
        
        res.cookie("token", "", {
            httpOnly: true,
            expires: new Date(0)
        });

        res.json({
            message: "Logout Successfully"
        })

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

exports.getMe = (req, res) => {
    res.json(req.user);
}