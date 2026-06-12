const express=require('express');
const cors=require('cors');
const connectDB=require('./db');
const Student=require('./Student');

connectDB();
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/auth',require('./authRoutes'));

app.get('/api/students',async(req,res)=>res.json(await Student.find()));
app.post('/api/students',async(req,res)=>res.json(await Student.create(req.body)));

app.listen(5000,()=>console.log('Running'));
