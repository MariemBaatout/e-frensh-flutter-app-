//to use express we have to import it 
//express is used pour faire appel au methode rest 
const express = require('express');
const mongoose = require('mongoose');
const connection = require('./utils/connection');
const dotenv = require('dotenv');
dotenv.config();


//initialiser application
let app = null ;
//port for app connection
let port = null ;


//initialiser les variables 
const initVar = async()=>{
    port = process.env.PORT;
    app = express();
}

//function to listen to the port 
const ListenToPort = async ()=>{
    app.listen(port , async() =>{
        console.log("Rest Api Port Connected " +port);
    });
}


//trigger the function
initVar().then(()=>{
    ListenToPort().then(()=>{
        middleware().then(()=>{
            connection();
        })
    }) 
});

//mongoose schema 

const User = require("./models/user");
const Course = require("./models/course");
const Quiz = require("./models/quiz");
const Score = require("./models/score");
const Admin = require("./models/admin");
const Avis = require("./models/avis");



//api controllers
const userController = require('./apiControllers/userController');
const adminController = require('./apiControllers/adminController');
const courseController = require('./apiControllers/courseController');
const quizController = require('./apiControllers/quizController');
const avisController = require('./apiControllers/avisController');



//create a MiddleWare function to help us listen to the routes 
middleware = async()=>{
    //this will help us to get json response
    app.use("/uploads",express.static("uploads"));
    app.use(express.urlencoded({extended: false}));
    app.use(express.json({extended: false}));
    app.use('/',userController);
    app.use('/',adminController);
    app.use('/',courseController);
    app.use('/',quizController);
    app.use('/',avisController);


    //admin json response
    app.use('/api/auth/AdminSignup',adminController);
    app.use('/api/auth/AdminLogin',adminController);
    app.use('/api/auth/getAdmin/:adminId',adminController);
    app.use('/api/auth/getAdmin',adminController);

    //user json response
    
        //signup and login
    app.use('/api/auth/signup',userController);
    app.use('/api/auth/getUser/:userId',userController);
    app.use('/api/auth/getUser',userController);
    app.use('/api/auth/login',userController);
    app.use('/api/auth/logout',userController);
        //check unique email 
    app.use('/api/auth/checkEmail/:email',userController);
        //update password 
    app.use('/api/auth/UpdatePassword/:email',userController);
    app.use('/api/auth/getOneProfil',userController);
    


    //course json response
    app.use('/api/auth/AddCourse',courseController);
    app.use('/api/auth/AddCourseImage/:courseId',courseController);
    app.use('/api/auth/getAllCourse',courseController);
    app.use('/api/auth/getOneCourse/:courseId',courseController);
    app.use('/api/auth/searchCourse/:key',courseController);
    app.use('/api/auth/UpdateCourse/:courseId',courseController);
    app.use('/api/auth/deleteCourse/:courseId',courseController);
    app.use('/api/auth/toggleCourseCompletion/:courseId',courseController);

    //quiz json response
    app.use('/api/auth/AddQuiz',quizController);
    app.use('/api/auth/getAllQuiz',quizController);
    app.use('/api/auth/searchQuiz/:key',quizController);
    app.use('/api/auth/getOneQuiz/:quizId',quizController);
    app.use('/api/auth/AddScore',quizController);
    app.use('/api/auth/getAllScore',quizController);

    //feedback json response

    app.use('/api/auth/AddFeedback',avisController);
    app.use('/api/auth/getAllFeedbacks',avisController);

}



