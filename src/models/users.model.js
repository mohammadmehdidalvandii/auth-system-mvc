const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
});

const model = mongoose.models.Users || mongoose.model('Users',schema);

module.exports = model;