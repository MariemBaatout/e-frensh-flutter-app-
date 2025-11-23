//This file will describe our user 

const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    _id: {
        type: mongoose.Schema.Types.ObjectId,
        auto: true,
        alias: 'adminId' // specify the alias option
      },
      
    name:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,
        //two different users can't have same email
        unique:true,

    },
    password:{
        type:String,
        required:true,

    },
},
{timestamps: true,}
);

const Admin = mongoose.model("Admin",adminSchema,'admin');
module.exports = Admin ;