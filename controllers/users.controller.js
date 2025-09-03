const User = require("../models/user");
const bcrypt = require('bcrypt');
const saltRounds = 10;
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.homeRoute = (req,res)=>{
    res.send("Home route");
};

exports.getAllUsers = async (req,res)=>{
    try {
        const users =await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.getUserByEmail = async (req,res)=>{
    try {
        const user = await User.findOne({email:req.params.email});
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.saveNewUser = async (req,res)=>{
    try {
        const user = await User.findOne({email: req.body.email});
        if( user ){
            return res.send("User Already Exists! Try Login instead.");
        }
        bcrypt.hash(req.body.password, saltRounds, async function(err, hash) {
            const newUser = new User({
        email: req.body.email,
        name: req.body.name,
        password: hash
        });
        await newUser.save();
        res.status(201).json(newUser);
        });
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.updateUserById = async (req,res)=>{
    try {
        const user = await User.findOne({email:req.params.email});
        user.name = req.body.name;
        await user.save();
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.deleteUserByEmail = async (req,res)=>{
    try {
        await User.deleteOne({email:req.params.email});
        res.status(200).json({message:"User Deleted!"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


exports.loginWithEmailPass = async (req,res)=>{
    const user = await User.findOne({email:req.body.email});
    if( !user ){
        return res.status(404).json({message:"User not found"});
    }
    const isPasswordMatched = await bcrypt.compare(req.body.password, user.password);
    if( !isPasswordMatched ){
        return res.status(200).json({message:"Wrong Password"});
    }
    const name = user.name;
    const payload = {
        id: user._id,
        name: user.name,
        email: user.email
    };
    const token = jwt.sign(payload, process.env.TOKEN_SECRET_KEY, {
        expiresIn: "2d"
    });
    res.status(200).send({
        message: "Login Successful",
        token: "Bearer "+token
    });
};

exports.goToProfile = (req,res)=>{//WE HAVE USER HERE IN REQ
    res.send({
        message: `Profile Page.<br/>Name: ${req.user.name}<br/>Email: ${req.user.email}`
    });
};