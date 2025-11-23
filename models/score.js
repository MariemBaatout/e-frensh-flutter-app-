

const mongoose = require('mongoose');

const scoreSchema = new mongoose.Schema({
    
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
        alias: 'scoreId' // specify the alias option
      },
      email:{
        type:String,

      },
    correctAnswer:{
        type:String,

    },
    incorrectAnswer:{
        type:String,

        

    },

    score:{
        type:String,
        default:"",

    },
    responseTime:{
        type:String,
        default: '0',

    },
    
    
},
    {timestamps:true}
);

const Score = mongoose.model("Scores",scoreSchema,'score');
module.exports = Score ;