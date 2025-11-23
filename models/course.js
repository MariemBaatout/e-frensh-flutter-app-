//This file will describe a doctor or life trainer patient 

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
        alias: 'courseId' // specify the alias option
      },
      email:{
        type:String,

      },
    name:{
        type:String,

    },
    image:{
        type:String,

        default:"",

    },

    description:{
        type:String,

    },
    videoLink:{
        type:String,

    },
    playlistLink:{
        type:String,

    },
    type:{
        type:String,

    },
    completed: {
        type: Boolean,
        default: false, // Corrected to a boolean
      },
},
    {timestamps:true}
);
//create a table named Activities that contains all the activities
const Course = mongoose.model("Courses",courseSchema,'course');
module.exports = Course ;