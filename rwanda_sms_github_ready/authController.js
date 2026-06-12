const User=require('./User');
const token=require('./generateToken');

exports.register=async(req,res)=>{
 const user=await User.create(req.body);
 res.json({token:token(user._id)});
};

exports.login=async(req,res)=>{
 const bcrypt=require('bcryptjs');
 const user=await User.findOne({email:req.body.email});
 if(!user) return res.status(401).json({message:'Invalid'});
 const ok=await bcrypt.compare(req.body.password,user.password);
 if(!ok) return res.status(401).json({message:'Invalid'});
 res.json({token:token(user._id),user});
};
