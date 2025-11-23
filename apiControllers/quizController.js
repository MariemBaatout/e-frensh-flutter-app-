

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





const Quiz = require('../models/quiz');
const Score = require('../models/score');


const routes = express.Router();




  //add quiz route
routes.post('/api/auth/AddQuiz',checkToken.checkToken, async (req,res)=>{

  const quiz =  new Quiz({
      email:req.decoded.email,
      title:req.body.title,
      type:req.body.type,
      questions:req.body.questions,
      
      
  });
  await quiz.save();
  res.json({
      quiz_details:quiz
  });
});


//get all quiz route 
routes.get('/api/auth/getAllQuiz' , async (req,res)=>{

    const quiz = await Quiz.find({},{
        _id: 0,
        quizId: '$_id',
        email:1,
       title: 1,
        type: 1,
        videoLink:1,
        questions:1,
        createdAt:1,
        updatedAt:1,
    });
    res.json(quiz);
});

//search specific quiz
routes.get('/api/auth/searchQuiz/:key' , async (req,res)=>{

    const quiz = await Quiz.find(
        {
            "$or":[
                {title:{$regex:req.params.key}},
                
            ]
        }
    );
   res.send(quiz);
});

//get specific quiz
routes.get('/api/auth/getOneQuiz/:quizId' ,async (req,res)=>{
    const quiz = await Quiz.findById(req.params.quizId);
    res.send(quiz);
});

// add score
routes.post('/api/auth/AddScore',checkToken.checkToken, async (req,res)=>{
    console.log('Request Body:', req.body);
    const score =  new Score({
        email:req.decoded.email,
        correctAnswer:req.body.correctAnswer,
        incorrectAnswer:req.body.incorrectAnswer,
        score:req.body.score,
        responseTime:req.body.responseTime,
        
        
    });
    await score.save();
    res.json({
        score_details:score
    });
  });


  routes.get('/api/auth/getAllScore' , async (req,res)=>{

    const score = await Score.find({},{
        _id: 0,
        scoreId: '$_id',
        email:1,
       correctAnswer: 1,
        incorrectAnswer: 1,
        score:1,
        responseTime:1,
        createdAt:1,
        updatedAt:1,
    });
    console.log('Fetched Scores:', score); 
    res.json(score);
});




module.exports = routes;