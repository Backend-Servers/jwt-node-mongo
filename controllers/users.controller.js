const User = require("../models/user");
const bcrypt = require('bcrypt');
const saltRounds = 10;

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
        bcrypt.hash(req.body.password, saltRounds, async function(err, hash) {
            const user = new User({
        email: req.body.email,
        name: req.body.name,
        password: hash
        });
        await user.save();
        res.status(201).json(user);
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
    if( user ){
        bcrypt.compare(req.body.password, user.password, function(err, result) {
            if( result === true ){
                const name = user.name;
                res.status(200).json({message:`User found. Name: ${name}`});
            }else{
                res.status(200).json({message:"Wrong Password"});
            }
        });
    }else{
        res.status(404).json({message:"User not found"});
    }
};