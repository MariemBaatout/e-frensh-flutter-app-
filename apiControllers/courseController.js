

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
const path = require('path');
const multer = require('multer');




const Course = require('../models/course');


const routes = express.Router();

//multer configuration
const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        //uploads is the file where pictures will be stored
        cb(null,"./uploads")
    },
    filename:(req,file,cb)=>{
        cb(null, file.originalname);
    },
});

const upload = multer({
    storage:storage,
});




//add course image 
routes.put('/api/auth/AddCourseImage/:courseId', checkToken.checkToken, upload.single("image"), async (req, res) => {
    try {
        const course = await Course.findOneAndUpdate(
            { _id: req.params.courseId },
            { $set: { image: req.file.path } },
            { new: true } // Return the updated document
        );

        if (!course) {
            return res.status(404).send({ message: "Course not found" });
        }

        const response = {
            message: "Image updated successfully",
            data: course,
        };
        return res.status(200).send(response);
    } catch (err) {
        return res.status(500).send(err);
    }
});

//add course route
routes.post('/api/auth/AddCourse',checkToken.checkToken, async (req,res)=>{

    const course =  new Course({
        email:req.decoded.email,
        name:req.body.name,
        videoLink:req.body.videoLink,
        playlistLink:req.body.playlistLink,
        type:req.body.type,
        description:req.body.description,
    });
    await course.save();
    res.json({
        course_details:course
    });
});




//get all courses route 
routes.get('/api/auth/getAllCourse' , async (req,res)=>{

    const course = await Course.find({},{
        _id: 0,
        courseId: '$_id',
        email:1,
        name: 1,
        image: 1,
        videoLink:1,
        playlistLink:1,
        type : 1 ,
        description:1,
        completed:1,
        createdAt:1,
        updatedAt:1,
    });
    res.json(course);
});

//get specific course
routes.get('/api/auth/getOneCourse/:courseId' ,async (req,res)=>{
    const course = await Course.findById(req.params.courseId);
    res.send(course);
});

//search specific course
routes.get('/api/auth/searchCourse/:key' , async (req,res)=>{

    const course = await Course.find(
        {
            "$or":[
                {name:{$regex:req.params.key}},
                
            ]
        }
    );
   res.send(course);
});


//update specific course
routes.put('/api/auth/UpdateCourse/:courseId' ,checkToken.checkToken, async (req,res)=>{
    Course.findOneAndUpdate({_id:req.params.courseId},{
        email:req.decoded.email,
        name:req.body.name,
        image:req.body.image,
        videoLink:req.body.videoLink,
        playlistLink:req.body.playlistLink,
        type:req.body.type,
        description:req.body.description,
        completed:req.body.completed,
    }).then(async()=>{
        console.log('course updated successfully');
        res.json(await Course.find())
    });
});

//update completed button 
routes.patch('/api/auth/toggleCourseCompletion/:courseId', async (req, res) => {
    try {
      const { courseId } = req.params;
      const { completed } = req.body;
  
      const updatedCourse = await Course.findByIdAndUpdate(
        courseId,
        { completed: completed },
        { new: true } // Return the updated document
      );
  
      if (!updatedCourse) {
        return res.status(404).json({ message: 'Course not found' });
      }
  
      res.json(updatedCourse);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  });

//delete specific course
routes.delete('/api/auth/deleteCourse/:courseId' , async (req,res)=>{

    Course.findOneAndDelete({_id:req.params.courseId}).then(async()=>{
        console.log('course deleted successfully');
        res.json(await Course.find())
    });
});


module.exports = routes;