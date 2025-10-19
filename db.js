const mongoose=require('mongoose');
const MongoURL='mongodb://localhost:27017/url_DB';

mongoose.connect(MongoURL,{
    UseNewUrlParser:true,
    UseUnifiedTopology:true
})

const db=mongoose.connection;

db.on('connected',()=>{
    console.log('MongoDB connected successfully');
})

db.on('disconnected',()=>{
    console.log('MongoDB disconnected');
})

db.on('error',(err)=>{
    console.log('Error while connecting to MongoDB',err);
})

module.exports=db;