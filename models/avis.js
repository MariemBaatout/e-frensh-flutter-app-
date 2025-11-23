//This file will describe a doctor or life trainer patient 

const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
    
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
        alias: 'avisId' // specify the alias option
      },
      email:{
        type:String,

      },
      avis: {
        type: String,
        required: [true, "Feedback (avis) is required"], // avis is required
        trim: true, // Trim whitespace
    },
    
},
    {timestamps:true}
);

const Avis = mongoose.model("Avis",feedbackSchema,'avis');
module.exports = Avis ;