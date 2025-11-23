//handle all the routes that we are going to use to send register and login

const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const config = require('../utils/config');
const checkToken = require('../utils/checkToken');

const Admin = require('../models/admin');
const Token = require('../models/token');



const routes = express.Router();


//signup route
routes.post('/api/auth/AdminSignup' , async (req,res)=>{

    //generate hashed password 
        //1 generate salt 
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(req.body.password,salt);
    const admin = await new Admin({
        _id : req.body.adminId,
        name:req.body.name,
        email:req.body.email,
        password:hashPassword,
    });
    await admin.save();
    
  const newAdmin = await Admin.aggregate([
    { $match: { _id: admin._id } },
    {
      $addFields: {
        adminId: { $toString: "$_id" },
      },
    },
    { $project: { _id: 0 } },
  ]);

  res.json(newAdmin[0]);
});


//login route
routes.post('/api/auth/AdminLogin', async (req, res) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email });
    if (!admin) {
      return res.status(401).json({ message: 'Admin does not exist, please sign up' });
    }

    const validPassword = await bcrypt.compare(req.body.password, admin.password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials, check login details' });
    }

    const token = jwt.sign({ email: admin.email }, config.key, { expiresIn: '24h' });

    await Token.create({ admin: admin.email, token });

    res.json({ token, admin, message: 'Success' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});


//get specific user route 
routes.get('/api/auth/getAdmin/:adminId' , checkToken.checkToken,  async (req,res)=>{
    console.log("Token is valid. Decoded token:", req.decoded);
    try {
        const admin = await Admin.findOne({_id: req.params.adminId}, {
          _id: 0,
          adminId: '$_id',
          name: 1,
          email: 1,
          password: 1,
          createdAt: 1,
          updatedAt: 1,
        });
        res.json(admin);
      } catch (err) {
        console.log("An error occurred while fetching admin data:", err);
        res.json({
          status: false,
          msg: "An error occurred while fetching admin data",
        });
      }
});
//check unique email 

routes.get('/api/auth/checkAdminEmail/:email' , async (req,res)=>{

        const admin = await Admin.findOne({email: req.params.email}, {
          _id: 0,
          adminId: '$_id',
          name: 1,
          email: 1,
          password: 1,
          createdAt: 1,
          updatedAt: 1,
        });
        if(admin !== null){
            res.json({
                status: true ,
                admin});
        }else{
            res.json({
                status: false ,
                admin});
        }
      
});


routes.get('/api/auth/getAdmin' ,  async (req,res)=>{
    const admin = await Admin.find({},{
        _id: 0,
        adminId: '$_id',
        name: 1,
        email: 1,
        password: 1,
        createdAt: 1,
        updatedAt: 1,
      });
    res.json(admin);
});
module.exports = routes;