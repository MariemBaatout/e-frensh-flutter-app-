

const express = require('express');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();
let MONGO_URL=process.env.MONGO_DB_URL;

const connection = require('../utils/connection');
const mongoose = require('mongoose');

const jwt = require('jsonwebtoken');
const config = require('../utils/config');
const checkToken = require('../utils/checkToken');






const Avis = require('../models/avis');


const routes = express.Router();





routes.post('/api/auth/AddFeedback', checkToken.checkToken, async (req, res) => {
    // Check if the required field 'avis' is present in the request body
    if (!req.body.avis || typeof req.body.avis !== 'string') {
        return res.status(400).json({ message: "Feedback (avis) is required and must be a string." });
    }

    try {
        const avis = new Avis({
            email: req.decoded.email,
            avis: req.body.avis,
        });
    
        await avis.save();
        res.json({ avis_details: avis });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: "Validation error", errors: error.errors });
        }
        res.status(500).json({ message: "An error occurred", error });
    }
    
});




//get all feedbacks route 
routes.get('/api/auth/getAllFeedbacks' , async (req,res)=>{

    const avis = await Avis.find({},{
        _id: 0,
        avisId: '$_id',
        email:1,
        avis: 1,
        createdAt:1,
        updatedAt:1,
    });
    res.json(avis);
});


module.exports = routes;