const mongoose=require('mongoose');
module.exports=mongoose.model('School',new mongoose.Schema({
 name:String,
 code:{type:String,unique:true},
 district:String,
 sector:String
},{timestamps:true}));
