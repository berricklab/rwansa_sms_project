const mongoose=require('mongoose');
module.exports=mongoose.model('Student',new mongoose.Schema({
 studentCode:String,
 firstName:String,
 lastName:String,
 gender:String,
 className:String,
 school:{type:mongoose.Schema.Types.ObjectId,ref:'School'}
},{timestamps:true}));
