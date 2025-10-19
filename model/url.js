const mongoose=require('mongoose');
const URLSchema=mongoose.Schema({
    shortId:{
        type:String,
        required:true,
        unique:true
    },
    originalUrl:{
        type:String,
        required:true,
    }
})

const url=mongoose.model('url',URLSchema);
module.exports=url;